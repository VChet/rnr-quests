import { describe, expect, it } from "vitest";
import {
  decodeSPSV,
  getMissionsFromSave,
  parseSaveXML,
  SPSVDecodeError
} from "@/services/save-parser";

describe("save parser", () => {
  describe("decodeSPSV", () => {
    function concatBytes(...parts: Uint8Array[]): Uint8Array {
      const result = new Uint8Array(parts.reduce((total, part) => total + part.byteLength, 0));
      let offset = 0;
      for (const part of parts) {
        result.set(part, offset);
        offset += part.byteLength;
      }
      return result;
    }

    function ascii(value: string): Uint8Array {
      return Uint8Array.from([...value].map((character) => character.charCodeAt(0)));
    }

    function uint16BE(value: number): Uint8Array {
      const result = new Uint8Array(2);
      new DataView(result.buffer).setUint16(0, value, false);
      return result;
    }

    function uint32(value: number, littleEndian = false): Uint8Array {
      const result = new Uint8Array(4);
      new DataView(result.buffer).setUint32(0, value, littleEndian);
      return result;
    }

    function int32BE(value: number): Uint8Array {
      const result = new Uint8Array(4);
      new DataView(result.buffer).setInt32(0, value, false);
      return result;
    }

    function createJavaPayload(xml: string, options: { className?: string, arrayLength?: number } = {}): Uint8Array {
      const className = options.className ?? "[B";
      const xmlBytes = Uint8Array.from([...xml].map((character) => character.charCodeAt(0)));
      const arrayLength = options.arrayLength ?? xmlBytes.byteLength;
      return concatBytes(
        Uint8Array.from([0xAC, 0xED, 0x00, 0x05]),
        Uint8Array.from([0x75, 0x72]),
        uint16BE(className.length),
        ascii(className),
        new Uint8Array(8),
        Uint8Array.from([0x02]),
        uint16BE(0),
        Uint8Array.from([0x78, 0x70]),
        int32BE(arrayLength),
        arrayLength >= 0 ? xmlBytes : new Uint8Array()
      );
    }

    function createC3POSection(xml: string, options: { signature?: string, javaPayload?: Uint8Array } = {}): Uint8Array {
      const payload = options.javaPayload ?? createJavaPayload(xml);
      return concatBytes(ascii(options.signature ?? "SCRS"), uint32(payload.byteLength, true), payload);
    }

    function createSPSV(sectionName: string, section: Uint8Array): Uint8Array {
      const headerPayloadLength = 20;
      const headerEnd = 8 + headerPayloadLength;
      const header = concatBytes(
        ascii("HEAD"),
        uint32(headerPayloadLength, true),
        ascii("TASK"),
        uint32(12, true),
        ascii(sectionName),
        uint32(headerEnd, true),
        uint32(0)
      );
      return concatBytes(header, section);
    }

    it("rejects a missing HEAD signature", async () => {
      await expect(decodeSPSV(concatBytes(ascii("NOPE"), uint32(0, true)))).rejects.toThrow(
        new SPSVDecodeError("Invalid save: HEAD signature not found.")
      );
    });

    it("rejects a truncated header", async () => {
      await expect(decodeSPSV(ascii("HEAD"))).rejects.toThrow(SPSVDecodeError);
    });

    it("rejects incorrect TASK directory records", async () => {
      const bytes = concatBytes(ascii("HEAD"), uint32(8, true), ascii("NOPE"), uint32(12, true));
      await expect(decodeSPSV(bytes)).rejects.toThrow(/TASK signature not found/);
    });

    it("rejects unsupported TASK record lengths", async () => {
      const bytes = concatBytes(
        ascii("HEAD"),
        uint32(20, true),
        ascii("TASK"),
        uint32(11, true),
        ascii("C3PO"),
        uint32(28, true),
        uint32(0)
      );
      await expect(decodeSPSV(bytes)).rejects.toThrow(/Unsupported TASK record length/);
    });

    it("rejects section offsets outside the file", async () => {
      const bytes = concatBytes(
        ascii("HEAD"),
        uint32(20, true),
        ascii("TASK"),
        uint32(12, true),
        ascii("C3PO"),
        uint32(9999, true),
        uint32(0)
      );
      await expect(decodeSPSV(bytes)).rejects.toThrow(/points outside|Invalid byte range/);
    });

    it("rejects a missing C3PO section", async () => {
      await expect(decodeSPSV(createSPSV("JUNK", ascii("data")))).rejects.toThrow(
        "Required C3PO save section was not found."
      );
    });

    it("rejects an incorrect SCRS signature", async () => {
      await expect(decodeSPSV(createSPSV("C3PO", createC3POSection("<RnRSave/>", { signature: "BAD!" }))))
        .rejects
        .toThrow(/does not start with SCRS/);
    });

    it("rejects an invalid Java serialization header", async () => {
      const payload = Uint8Array.from([0, 0, 0, 0]);
      await expect(decodeSPSV(createSPSV("C3PO", createC3POSection("", { javaPayload: payload }))))
        .rejects
        .toThrow(/Java serialization header/);
    });

    it("rejects unsupported serialized Java types", async () => {
      const payload = createJavaPayload("<RnRSave/>", { className: "[Ljava.lang.String;" });
      await expect(decodeSPSV(createSPSV("C3PO", createC3POSection("", { javaPayload: payload }))))
        .rejects
        .toThrow(/Unsupported Java serialized type/);
    });

    it("rejects a negative serialized array length", async () => {
      const payload = createJavaPayload("", { arrayLength: -1 });
      await expect(decodeSPSV(createSPSV("C3PO", createC3POSection("", { javaPayload: payload }))))
        .rejects
        .toThrow(/Invalid Java byte-array length/);
    });

    it("rejects a serialized array length outside the payload", async () => {
      const payload = createJavaPayload("<RnRSave/>", { arrayLength: 100 });
      await expect(decodeSPSV(createSPSV("C3PO", createC3POSection("", { javaPayload: payload }))))
        .rejects
        .toThrow(/serialized XML byte array/);
    });

    it("decodes a valid SPSV and returns the parsed save", async () => {
      const section = createC3POSection(`
        <RnRSave version="42">
          <missions>
            <finishedmissions><element><string value="side=done"/></element></finishedmissions>
          </missions>
        </RnRSave>
      `);
      const spsv = createSPSV("C3PO", section);

      const result = await decodeSPSV(spsv);

      expect(result.format).toBe("Rig'n'Roll SPSV");
      expect(result.saveVersion).toBe("42");
      expect(result.fileSize).toBe(spsv.byteLength);
      expect(result.finishedMissionIds).toEqual(["side=done"]);
      expect(result.sections).toEqual([
        { name: "C3PO", offset: 28, flags: 0, byteLength: section.byteLength }
      ]);
    });
  });
  describe("parseSaveXML", () => {
    it("ignores an XML declaration before the save root", () => {
      const result = parseSaveXML('<?xml version="1.0" encoding="windows-1252"?><RnRSave version="1"/>', 0, []);
      expect(result.saveVersion).toBe("1");
    });

    it("rejects malformed XML", () => {
      expect(() => parseSaveXML("<RnRSave><missions></RnRSave>", 0, [])).toThrow(SPSVDecodeError);
    });

    it("rejects documents with multiple roots", () => {
      expect(() => parseSaveXML("<RnRSave/><Other/>", 0, [])).toThrow(SPSVDecodeError);
    });

    it("rejects DOCTYPE declarations", () => {
      expect(() => parseSaveXML("<!DOCTYPE RnRSave><RnRSave/>", 0, []))
        .toThrow(new SPSVDecodeError("DOCTYPE declarations are not supported in save XML."));
    });

    it("handles missing optional sections with empty defaults", () => {
      const result = parseSaveXML('<RnRSave version="1"/>', 321, []);

      expect(result.saveVersion).toBe("1");
      expect(result.fileSize).toBe(321);
      expect(result.sections).toEqual([]);
      expect(result.activeMissionPool).toEqual([]);
      expect(result.missionPriorities).toEqual([]);
      expect(result.finishedMissionIds).toEqual([]);
      expect(result.missionLog).toEqual([]);
      expect(result.journal).toEqual([]);
      expect(result.newspaper).toEqual({ tenders: [], bigRaceAnnouncements: [] });
      expect(result.bigRace).toBeNull();
      expect(result.statistics).toEqual({ sideMissionsCompleted: 0, storyMissionsCompleted: 0 });
    });

    it("ignores empty elements and missing attributes", () => {
      const result = parseSaveXML(`
        <RnRSave>
          <missions>
            <activemissions><element/><element><string/></element></activemissions>
            <finishedmissions><element/><element><string value=""/></element></finishedmissions>
          </missions>
          <organiser><items><element><organisernode type="baseDelivery"/></element></items></organiser>
        </RnRSave>
      `, 0, []);

      expect(result.activeMissionPool).toEqual([]);
      expect(result.finishedMissionIds).toEqual([""]);
    });

    it("parses true and false boolean values", () => {
      const result = parseSaveXML(`
        <RnRSave>
          <scenario_flags>
            <static_flag name="enabled" value="true"/>
            <static_flag name="disabled" value="false"/>
          </scenario_flags>
          <bigrace firsttime="true" monstercuppassed="false"/>
        </RnRSave>
      `, 0, []);

      expect(result.scenarioFlags).toEqual({ enabled: true, disabled: false });
      expect(result.bigRace).toEqual({
        firstTime: true,
        monsterCupPassed: false,
        seriesHigh: null,
        seriesLow: null,
        lastScheduled: null,
        nextRace: null
      });
    });

    it("preserves zero and rejects malformed numbers", () => {
      const result = parseSaveXML(`
        <RnRSave>
          <missions>
            <missionspriorities>
              <element><string value="m1"/><int value="0"/></element>
              <element><string value="m2"/><int value="bad"/></element>
            </missionspriorities>
          </missions>
          <newspaper>
            <newspaper_tender destination="A" multiplier="0"/>
            <newspaper_tender destination="B" multiplier="NaN"/>
          </newspaper>
        </RnRSave>
      `, 0, []);

      expect(result.missionPriorities).toEqual([{ missionId: "m1", priority: 0 }]);
      expect(result.newspaper.tenders).toEqual([
        { date: { year: null, month: null, day: null, hour: null, minute: null }, destination: "A", multiplier: 0, bases: [] },
        { date: { year: null, month: null, day: null, hour: null, minute: null }, destination: "B", multiplier: null, bases: [] }
      ]);
    });

    it("returns null for incomplete game dates", () => {
      const result = parseSaveXML(`
        <RnRSave>
          <journal>
            <journalElement><date><coretime year="2024" month="5"/></date><macrosBody/></journalElement>
          </journal>
        </RnRSave>
      `, 0, []);

      expect(result.journal).toEqual([{ date: null, namespace: null, locref: null, macros: [] }]);
    });

    it("ignores unknown XML sections", () => {
      const result = parseSaveXML(`
        <RnRSave version="1">
          <unknown>
            <nested value="ignored"/>
          </unknown>
          <FutureFeature><value>ignored</value></FutureFeature>
        </RnRSave>
      `, 0, []);

      expect(result.saveVersion).toBe("1");
      expect(result.activeMissionPool).toEqual([]);
      expect(result.finishedMissionIds).toEqual([]);
    });

    it("decodes numeric apostrophe entities in mission IDs", () => {
      const result = parseSaveXML(`
        <RnRSave>
          <missions>
            <finishedmissions>
              <element><string value="o&#39;Leary=girl_helper"/></element>
            </finishedmissions>
          </missions>
        </RnRSave>
      `, 0, []);

      expect(result.finishedMissionIds).toEqual(["o'Leary=girl_helper"]);
    });

    it("parses repeated entries and derives save statistics", () => {
      const xml = `
        <RnRSave version="1">
          <missions>
            <activemissions>
              <element><string value="m1"/></element>
              <element><string value="side=1"/></element>
            </activemissions>
            <finishedmissions><element><string value="side=1"/></element></finishedmissions>
          </missions>
          <missionslog>
            <element><string value="m1"/><element><string value="MISSION_COMPLETE"/></element></element>
          </missionslog>
          <organiser>
            <items>
              <element>
                <organisernode id="order-1" type="baseDelivery" status="executedMission">
                  <reward estimate_money="150" real_money="125"/>
                </organisernode>
              </element>
            </items>
          </organiser>
          <ScenarioStage><stage> 3 </stage></ScenarioStage>
        </RnRSave>
      `;

      const result = parseSaveXML(xml, 512, []);

      expect(result.saveVersion).toBe("1");
      expect(result.activeMissionPool).toEqual(["m1", "side=1"]);
      expect(result.finishedMissionIds).toEqual(["side=1"]);
      expect(result.missionLog).toEqual([{ id: "m1", type: "story", events: ["MISSION_COMPLETE"], completed: true }]);
      expect(result.statistics).toEqual({ sideMissionsCompleted: 1, storyMissionsCompleted: 1 });
    });
  });
  describe("getMissionsFromSave", () => {
    const emptySave = () => ({
      activeMissionPool: [],
      finishedMissionIds: [],
      missionLog: [],
      orders: []
    });

    it.each(["PLAYER_DECLINED_MISSION", "FREIGHT_DELIVERY_EXPIRED"])(
      "marks mission log entries containing %s as failed",
      (event) => {
        const missions = getMissionsFromSave({
          ...emptySave(),
          missionLog: [{ id: "side=failed", type: "side", events: [event], completed: false }]
        });

        expect(missions).toEqual([{
          id: "side=failed",
          title: "side=failed",
          type: "side",
          status: "failed",
          events: [event]
        }]);
      }
    );

    it("preserves mission log events and removes duplicates", () => {
      const missions = getMissionsFromSave({
        ...emptySave(),
        missionLog: [{
          id: "side=mission",
          type: "side",
          events: ["MISSION_ACCEPTED", "MISSION_COMPLETE", "MISSION_COMPLETE"],
          completed: true
        }]
      });

      expect(missions).toEqual([{
        id: "side=mission",
        title: "side=mission",
        type: "side",
        status: "completed",
        events: ["MISSION_ACCEPTED", "MISSION_COMPLETE"]
      }]);
    });

    it("does not duplicate missions found in multiple sources", () => {
      const missions = getMissionsFromSave({
        activeMissionPool: ["side=shared"],
        missionLog: [{ id: "side=shared", type: "side", events: ["MISSION_COMPLETE"], completed: true }]
      });

      expect(missions).toHaveLength(1);
      expect(missions[0]).toEqual({
        id: "side=shared",
        title: "side=shared",
        type: "side",
        status: "completed",
        events: ["MISSION_COMPLETE"]
      });
    });

    it("uses the priority recorded < active < failed < completed", () => {
      const missions = getMissionsFromSave({
        activeMissionPool: ["side=priority"],
        missionLog: [{
          id: "side=priority",
          type: "side",
          events: ["PLAYER_DECLINED_MISSION"],
          completed: false
        }]
      });

      expect(missions[0]?.status).toBe("failed");
    });

    it("combines missions from active pool and mission logs", () => {
      const missions = getMissionsFromSave({
        activeMissionPool: ["side=active"],
        missionLog: [
          { id: "m1", type: "story", events: ["MISSION_COMPLETE"], completed: true },
          { id: "side=failed", type: "side", events: ["PLAYER_DECLINED_MISSION"], completed: false },
          { id: "side=recorded", type: "side", events: ["MISSION_ACCEPTED"], completed: false }
        ]
      });

      expect(missions.map(({ id, status }) => ({ id, status }))).toEqual([
        { id: "side=active", status: "active" },
        { id: "m1", status: "completed" },
        { id: "side=failed", status: "failed" },
        { id: "side=recorded", status: "recorded" }
      ]);
    });
  });
});
