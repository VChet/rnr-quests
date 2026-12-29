import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { attribute, ATTRIBUTE_PREFIX, isRecord } from "@/helpers/xml";
import { SOURCE_PATHS } from "@/services/game-data-parser/constants";
import { parseGameLocalizations } from "@/services/game-data-parser/extract-localizations";
import {
  parseGameMissions,
  parseMissionFiles,
  type GameMission,
  type GameRequirement
} from "@/services/game-data-parser/extract-missions";
import infoMissionIdsJson from "@/services/game-data-parser/extracted/info-mission-ids.json";
import localizationsJson from "@/services/game-data-parser/extracted/localizations.json";
import missionsJson from "@/services/game-data-parser/extracted/missions.json";
import gameDataSourceSchema from "./fixtures/game-data-source-schema.json";
import expectedInfoMissionIds from "./fixtures/info-mission-ids.json";

async function readMissionSources(): Promise<string[]> {
  const { readFile, readdir } = await import("node:fs/promises");
  const files = (await readdir(SOURCE_PATHS.missions))
    .filter((file) => file.endsWith("_missions.xml"))
    .sort();
  return Promise.all(files.map((file) => readFile(resolve(SOURCE_PATHS.missions, file), "utf8")));
}

function sortedUnique(values: readonly string[]): string[] {
  return [...new Set(values)].sort();
}

function flattenRequirements(requirements: readonly GameRequirement[]): GameRequirement[] {
  return requirements.flatMap((requirement) => [
    requirement,
    ...flattenRequirements(requirement.children ?? [])
  ]);
}

function stripRawSource(missions: Record<string, GameMission>) {
  const withoutSource = (value: object) => Object.fromEntries(
    Object.entries(value).filter(([key]) => key !== "source")
  );

  return Object.fromEntries(Object.entries(missions).map(([id, mission]) => [
    id,
    {
      ...withoutSource(mission),
      ...(mission.organizer ? { organizer: withoutSource(mission.organizer) } : {})
    }
  ]));
}

describe("game mission parser", () => {
  it("preserves channels, requirements, actions, organizer data and parent triggers", () => {
    const missions = parseMissionFiles(
      [{
        file: "fixture_missions.xml",
        xml: `
          <missions>
            <mission name="parent" org="parent" bounded="true" description="Parent mission">
              <quest_item QIPackage="" place="PICKUP" model="BOX" />
              <point name="FINISH" finish="" />
              <dependences><parentFor mission="child" /></dependences>
              <channels>
                <infochannel name="LiveDialogChannel" npc="NPC_1" resource="parent=start=LiveDialog">
                  <appear><action time="08:30" description="Show hint" /></appear>
                  <accept><action startmission="" name="this" /></accept>
                  <point name="OFFER" />
                </infochannel>
              </channels>
              <req>
                <RatingRequirement lowerBound="0.11" />
                <MissionCompleteRequirement mission="previous">
                  <MissionFinishedRequirement mission="nested_previous" />
                </MissionCompleteRequirement>
              </req>
              <start><action name="setflag" flag="started" /></start>
              <end>
                <cond type="MISSION_COMPLETE" />
                <action deactivatemission="" name="child" />
                <channels>
                  <infochannel name="LiveDialogChannel" npc="NPC_2" resource="child=start=LiveDialog">
                    <accept><action startmission="" name="child" /></accept>
                    <decline><action deactivatemission="" name="child" /></decline>
                    <point name="END_TRIGGER" />
                  </infochannel>
                </channels>
              </end>
            </mission>
            <mission name="child" org="child">
              <quest_item QIVisit="" model="VISIT" />
              <point name="CHILD_FINISH" finish="" />
            </mission>
          </missions>
        `
      }],
      [{
        file: "fixture_organizer.xml",
        xml: `
          <org>
            <element name="parent" type="pakageDelivery" importance="true" customer="CUSTOMER_1" customer_npc="NPC_1">
              <reward money="100" rating="0.01" />
              <forfeit money="50" />
              <periods from="08:00" to="22:00" />
              <fail_timeout_pickup value="10" />
            </element>
            <element name="child" type="visit" />
          </org>
        `
      }]
    );

    expect(missions.parent.kind).toBe("quest");
    expect(missions.parent.organizer?.type).toBe("pakageDelivery");
    expect(missions.parent.organizer?.importance).toBe(true);
    expect(missions.parent.organizer?.customerNpc).toBe("NPC_1");
    expect(missions.parent.organizer?.reward).toEqual({ money: "100", rating: "0.01" });
    expect(missions.parent.organizer?.forfeit).toEqual({ money: "50" });
    expect(missions.parent.organizer?.periods).toEqual([{ from: "08:00", to: "22:00" }]);
    expect(missions.parent.organizer?.failureConditions).toEqual([
      { type: "fail_timeout_pickup", attributes: { value: "10" } }
    ]);
    expect(missions.parent.offerPoints).toEqual(["OFFER"]);
    expect(missions.parent.pickupPoint).toBe("PICKUP");
    expect(missions.parent.finishPoint).toBe("FINISH");
    expect(missions.parent.questItem?.type).toBe("QIPackage");
    expect(missions.parent.requirements.map(({ type }) => type)).toEqual([
      "RatingRequirement",
      "MissionCompleteRequirement"
    ]);
    expect(missions.parent.requirements[1].children).toEqual([
      { type: "MissionFinishedRequirement", attributes: { mission: "nested_previous" } }
    ]);
    expect(missions.parent.startActions).toEqual([{ name: "setflag", flag: "started" }]);
    expect(missions.parent.channels[0].phases.accept).toEqual([{ startmission: "", name: "this" }]);
    expect(missions.child.parent).toEqual({
      mission: "parent",
      triggers: [{ phase: "accept", channel: "LiveDialogChannel", npc: "NPC_2" }],
      deactivateOnFailure: true
    });
    expect(missions.parent.source).toBeDefined();
  });

  it("extracts every mission and preserves all modeled and raw mission metadata", async () => {
    const [parsed, sourceFiles] = await Promise.all([parseGameMissions(), readMissionSources()]);

    const extractedMissions = missionsJson as Record<string, GameMission>;
    expect(Object.keys(parsed)).toHaveLength(351);
    expect(Object.keys(parsed)).toEqual(Object.keys(extractedMissions));
    expect(stripRawSource(parsed)).toEqual(stripRawSource(extractedMissions));
    expect(sourceFiles).toHaveLength(16);
    expect(attribute(parsed["dnm=HK1"].source, "name")).toBe("dnm=HK1");
    expect(attribute(parsed["dnm=HK1"].organizer?.source, "name")).toBe("dnm=HK1");

    const flatRequirements = Object.values(parsed).flatMap(({ requirements }) => flattenRequirements(requirements));
    expect(new Set(flatRequirements.map(({ type }) => type))).toEqual(new Set([
      "MissionCompleteRequirement",
      "MissionFinishedRequirement",
      "RatingRequirement",
      "PlayerInformedAboutMissionRequirement",
      "MissionFailureRequirement",
      "ScenarioFlagReq",
      "RankRequirement",
      "TimeRequirement",
      "MissionDeclinedRequirement"
    ]));
    expect(Object.values(parsed).every(({ source, organizer }) => source && organizer?.source)).toBe(true);
    expect(parsed["short_2_1=promo_mat"].requirements).toEqual([
      {
        type: "MissionFinishedRequirement",
        attributes: { mission: "short_2_1=pigs" },
        children: [{ type: "MissionCompleteRequirement", attributes: { mission: "short_2_1=wine" } }]
      }
    ]);
    expect(parsed["short_2_1=rock"].requirements).toEqual([
      {
        type: "MissionCompleteRequirement",
        attributes: { mission: "short_2_1=sword" },
        children: [{ type: "MissionFinishedRequirement", attributes: { mission: "short_2_1=nm" } }]
      }
    ]);
    for (const [id, mission] of Object.entries(parsed)) {
      if (!mission.parent) continue;
      expect(mission.parent.triggers.length, `Parent link for "${id}" has no explicit activation trigger`)
        .toBeGreaterThan(0);
    }
    expect(Object.entries(parsed).filter(([, mission]) => mission.kind === "info").map(([id]) => id))
      .toEqual(infoMissionIdsJson);
    expect(Object.values(parsed).filter(({ kind }) => kind === "info")).toHaveLength(18);
    expect(infoMissionIdsJson).toEqual(expectedInfoMissionIds);
  });

  it("rejects a mission without a matching organizer record", () => {
    expect(() => parseMissionFiles(
      [{ file: "orphan_mission.xml", xml: '<missions><mission name="orphan" /></missions>' }],
      []
    )).toThrow(/Mission "orphan" has no matching organizer entry/);
  });
});

function collectXmlSchema(roots: readonly { name: string, value: unknown }[]): {
  xmlElementPaths: string[]
  xmlAttributePaths: string[]
} {
  const elementPaths = new Set<string>();
  const attributePaths = new Set<string>();

  function visit(node: unknown, path: string): void {
    if (!isRecord(node)) return;

    for (const [key, value] of Object.entries(node)) {
      if (key.startsWith(ATTRIBUTE_PREFIX)) {
        attributePaths.add(`${path}/@${key.slice(ATTRIBUTE_PREFIX.length)}`);
        continue;
      }
      if (key === "#text") continue;

      const childPath = `${path}/${key}`;
      elementPaths.add(childPath);
      for (const entry of Array.isArray(value) ? value : [value]) visit(entry, childPath);
    }
  }

  for (const root of roots) visit(root.value, root.name);

  return {
    xmlElementPaths: sortedUnique([...elementPaths]),
    xmlAttributePaths: sortedUnique([...attributePaths])
  };
}

describe("game XML schema", () => {
  it("fails when the source XML schema changes and the extractor baseline is not reviewed", async () => {
    const gameMissions = await parseGameMissions();
    const values = Object.values(gameMissions);
    const sourceSchema = {
      missionAttributes: sortedUnique(values.flatMap(({ attributes }) => Object.keys(attributes))),
      missionElements: sortedUnique(values.flatMap(({ source }) =>
        Object.keys(source).filter((key) => !key.startsWith(ATTRIBUTE_PREFIX) && key !== "#text")
      )),
      organizerAttributes: sortedUnique(values.flatMap(({ organizer }) => organizer ? Object.keys(organizer.attributes) : [])),
      organizerElements: sortedUnique(values.flatMap(({ organizer }) => organizer ?
        Object.keys(organizer.source).filter((key) => !key.startsWith(ATTRIBUTE_PREFIX) && key !== "#text") :
        []
      )),
      channelTypes: sortedUnique(values.flatMap(({ channels }) => channels.map(({ type }) => type))),
      channelAttributes: sortedUnique(values.flatMap(({ channels }) =>
        channels.flatMap(({ attributes }) => Object.keys(attributes))
      )),
      questItemAttributes: sortedUnique(values.flatMap(({ questItem }) =>
        questItem ? Object.keys(questItem.attributes) : []
      )),
      requirementTypes: sortedUnique(values.flatMap(({ requirements }) =>
        flattenRequirements(requirements).map(({ type }) => type)
      )),
      requirementAttributes: sortedUnique(values.flatMap(({ requirements }) =>
        flattenRequirements(requirements).flatMap(({ attributes }) => Object.keys(attributes))
      )),
      actionAttributes: sortedUnique(values.flatMap(({ channels, startActions, endActions }) => [
        ...startActions,
        ...endActions,
        ...channels.flatMap(({ phases }) => Object.values(phases).flat())
      ].flatMap((action) => Object.keys(action)))),
      conditionAttributes: sortedUnique(values.flatMap(({ startConditions, endConditions }) =>
        [...startConditions, ...endConditions].flatMap((condition) => Object.keys(condition))
      )),
      conditionTypes: sortedUnique(values.flatMap(({ startConditions, endConditions }) =>
        [...startConditions, ...endConditions].map((condition) => condition.type).filter((type): type is string => Boolean(type))
      ))
    };

    Object.assign(sourceSchema, collectXmlSchema([
      ...values.map(({ source }) => ({ name: "mission", value: source })),
      ...values.flatMap(({ organizer }) => organizer ? [{ name: "organizer", value: organizer.source }] : [])
    ]));

    expect(sourceSchema).toEqual(gameDataSourceSchema);
  });
});

describe("game localization parser", () => {
  it("extracts localizations from the original XML files", async () => {
    const parsed = await parseGameLocalizations();
    expect(parsed).toEqual(localizationsJson);
  });
});
