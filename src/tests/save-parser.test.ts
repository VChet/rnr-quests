import { describe, expect, it } from "vitest";
import { SpsvDecodeError } from "@/services/save-parser/errors";
import { parseSaveXml } from "@/services/save-parser/xml-parser";

describe("save XML parser", () => {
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

    const result = parseSaveXml(xml, 512, []);

    expect(result.saveVersion).toBe("1");
    expect(result.activeMissionPool).toEqual(["m1", "side=1"]);
    expect(result.finishedMissionIds).toEqual(["side=1"]);
    expect(result.missionLog).toMatchObject([{ id: "m1", completed: true }]);
    expect(result.scenarioStageRaw).toBe("3");
    expect(result.statistics).toMatchObject({
      standardDeliveries: 1,
      sideMissionsCompleted: 1,
      storyMissionsCompleted: 1,
      totalRecordedRewards: 125
    });
  });

  it("rejects malformed XML", () => {
    expect(() => parseSaveXml("<RnRSave><missions></RnRSave>", 0, [])).toThrow(
      new SpsvDecodeError("The embedded RnRSave XML document is malformed.")
    );
  });

  it("continues to reject DOCTYPE declarations", () => {
    expect(() => parseSaveXml("<!DOCTYPE RnRSave><RnRSave/>", 0, [])).toThrow(
      new SpsvDecodeError("DOCTYPE declarations are not supported in save XML.")
    );
  });
});
