import { describe, expect, it } from "vitest";
import { missionPoints, storyPoints } from "@/data/map";
import quests from "@/data/quests";
import { getBlockerGroups, sideQuestKeys } from "@/helpers/quests";
import { isRecord } from "@/helpers/xml";
import localizationsJson from "@/services/game-data-parser/extracted/localizations.json";
import missionsJson from "@/services/game-data-parser/extracted/missions.json";
import {
  gameQuestCoverage,
  offerMethodOverrides,
  offerPointOverrides
} from "./fixtures/game-data-baseline";
import trackerOnlyBlockers from "./fixtures/tracker-only-blockers.json";
import unmappedGameOrganizer from "./fixtures/unmapped-game-organizer.json";
import unmappedGamePoints from "./fixtures/unmapped-game-points.json";
import unmappedGameRequirements from "./fixtures/unmapped-game-requirements.json";
import type { GameMission, GameRequirement } from "@/services/game-data-parser/extract-missions";
import type { Quest } from "@/types/quests";

const gameMissions = missionsJson as Record<string, GameMission>;
const offerMethodsByChannel: Record<string, Quest["offer"][]> = {
  CbvChannel: ["radio"],
  InBarTalkChannel: ["bar"],
  LiveDialogChannel: ["bar", "radio", "roadside", "visit"],
  NewspaperChannel: ["newspaper"],
  RadioChannel: ["news"]
};

type TextField = "title" | "giver";
interface QuestTextOverride {
  field: TextField
  formatted: string
  inGame: string
}

const questTextOverrides = [
  // Titles
  { field: "title", formatted: "УФО-эвакуация", inGame: "Уфо-эвакуация." },
  { field: "title", formatted: `Заказ для "Маджестик-13"`, inGame: `Заказ для "Маджестик-13".` },
  { field: "title", formatted: `Знакомство с "Маджестик-13"`, inGame: `Знакомство с "Маджестик-13".` },
  { field: "title", formatted: "Hendelson Katapulten, GmbH", inGame: "Hendelson Katapulten, HmbH" },
  { field: "title", formatted: "Мобильная лаборатория", inGame: "Мобильная лаборатория." },
  { field: "title", formatted: "Наскальная живопись", inGame: "Наскальная живопись." },
  { field: "title", formatted: "Научный прибор", inGame: "Научный прибор." },
  { field: "title", formatted: "Неопознанный материал", inGame: "Неопознанный материал." },
  { field: "title", formatted: "НЛО", inGame: "НЛО." },
  { field: "title", formatted: "Подозрительный грунт", inGame: "Подозрительный грунт." },
  { field: "title", formatted: `Сейф для "New El Rancho"`, inGame: `Сейф для "New El Rancho".` },
  { field: "title", formatted: "Список Шелдона", inGame: "Список Шелдона." },
  { field: "title", formatted: "УФО-овцы", inGame: "УФО-овцы." },
  { field: "title", formatted: "Шпионский шар", inGame: "Шпионский шар." },
  // Givers
  { field: "giver", formatted: "Shasta Festival", inGame: "Компания Shasta Festival" },
  { field: "giver", formatted: "Маджестик-13", inGame: `"Маджестик 13".` },
  { field: "giver", formatted: "Маджестик-13", inGame: `"Маджестик-13 ".` },
  { field: "giver", formatted: "Маджестик-13", inGame: `"Маджестик-13".` },
  { field: "giver", formatted: `"CA daylight"`, inGame: `"CA daylight".` },
  { field: "giver", formatted: "Николас Перепелов", inGame: "Николай Перепелов" },
  { field: "giver", formatted: "Николас Перепелов", inGame: "Я" },
  { field: "giver", formatted: "Hendelson Katapulten, GmbH", inGame: "Hendelson Katapulten, HmbH" },
  { field: "giver", formatted: "Hendelson Katapulten, GmbH", inGame: "Hedelson Katapulten" },
  { field: "giver", formatted: "Очень специальная доставка", inGame: `"Очень специальная доставка".` },
  { field: "giver", formatted: "Полицейский департамент Сан-Хосе", inGame: `"Полицейский департамент Сан-Хосе".` },
  { field: "giver", formatted: "Полицейский департамент Сан-Хосе", inGame: `"Полицейский департамент Сан-Хосе."` },
  { field: "giver", formatted: "Rainbow LTD", inGame: `"Rainbow LTD".` },
  { field: "giver", formatted: `Rainbow LTD"."Rainbow LTD`, inGame: `"Rainbow LTD"."Rainbow LTD".` },
  { field: "giver", formatted: `"Redding's Builders"`, inGame: `"Redding's builders"` },
  { field: "giver", formatted: `"New El Rancho"`, inGame: `"New El Rancho".` },
  { field: "giver", formatted: "SF South Airport", inGame: `"SF South Airport".` },
  { field: "giver", formatted: "Trans Tijuana", inGame: `"Trans Tijuana".` },
  { field: "giver", formatted: "Mitchell's Apple", inGame: `"Mitchell's Apple".` }
] as const satisfies readonly QuestTextOverride[];

function normalizeText(value: string): string {
  const normalized = value.trim();
  return normalized.startsWith("\"") && normalized.endsWith("\"") ?
    normalized.slice(1, -1).trim() :
    normalized;
}

function textOverrideKey({ field, formatted, inGame }: QuestTextOverride): string {
  return JSON.stringify([field, normalizeText(formatted), normalizeText(inGame)]);
}

function questBlockerIds(quest: Quest): string[] {
  return getBlockerGroups(quest.blockers).flat();
}

function flattenRequirements(requirements: readonly GameRequirement[]): GameRequirement[] {
  return requirements.flatMap((requirement) => [
    requirement,
    ...flattenRequirements(requirement.children ?? [])
  ]);
}

function sortedUnique(values: readonly string[]): string[] {
  return [...new Set(values)].sort();
}

describe("tracker coverage against game data", () => {
  it("keeps the known game-quest coverage differences explicit", () => {
    // Story missions have their own tracker catalogue/group and are intentionally
    // excluded from sideQuestKeys. Only compare the side-quest domain here.
    const gameSideQuestIds = new Set(
      Object.entries(gameMissions)
        .filter(([id, mission]) => mission.kind === "quest" && !/^(?:m\d+|sc\d+)$/i.test(id))
        .map(([id]) => id)
    );
    const missingFromTracker = sortedUnique([...gameSideQuestIds].filter((id) => !sideQuestKeys.has(id)));
    const trackerOnly = sortedUnique([...sideQuestKeys].filter((id) => !gameSideQuestIds.has(id)));

    expect(missingFromTracker).toEqual(gameQuestCoverage.missingFromTracker);
    expect(trackerOnly).toEqual(gameQuestCoverage.trackerOnly);

    for (const id of gameQuestCoverage.trackerOnly) {
      expect(gameMissions[id]?.kind, `Tracker-only entry "${id}" should be classified as an information event in the game data`).toBe("info");
    }
  });

  it("has an explicit offer-method mapping for every game offer channel", () => {
    const channelTypes = sortedUnique(Object.values(gameMissions).flatMap(({ channels }) =>
      channels.filter(({ scope }) => scope === "offer").map(({ type }) => type)
    ));
    const unmappedTypes = channelTypes.filter((type) => !(type in offerMethodsByChannel));
    expect(unmappedTypes, "New offer channel types need an explicit tracker mapping").toEqual([]);
  });

  it("uses an offer method supported by the matching game channel", () => {
    for (const quest of quests) {
      const mission = gameMissions[quest.id];
      if (!mission || mission.kind !== "quest") continue;

      const methods = mission.channels
        .filter(({ scope }) => scope === "offer")
        .flatMap(({ type }) => offerMethodsByChannel[type] ?? []);
      if (!methods.length) continue;

      const allowedMethods = offerMethodOverrides[quest.id] ? [offerMethodOverrides[quest.id]] : methods;
      expect(allowedMethods, `Quest "${quest.id}" has an offer method absent from its game channels`).toContain(quest.offer);
    }
  });

  it("keeps offer-method overrides limited to existing tracker quests", () => {
    const questIds = new Set(quests.map(({ id }) => id));
    const unused = Object.keys(offerMethodOverrides).filter((id) => !questIds.has(id));
    expect(unused).toEqual([]);
  });

  it("keeps offer-point overrides limited to existing tracker quests", () => {
    const questIds = new Set(quests.map(({ id }) => id));
    const unused = Object.keys(offerPointOverrides).filter((id) => !questIds.has(id));
    expect(unused).toEqual([]);
  });

  it("matches all offer locations, with only documented tracker overrides", () => {
    for (const quest of quests) {
      const mission = gameMissions[quest.id];
      if (!mission || mission.kind !== "quest") continue;

      const inheritedStartPoint = mission.pickupPoint ?? (
        mission.parent ? gameMissions[mission.parent.mission]?.finishPoint : undefined
      );
      const expected = offerPointOverrides[quest.id] ?? (
        mission.offerPoints.length ? mission.offerPoints : inheritedStartPoint ? [inheritedStartPoint] : []
      );

      const actual = sortedUnique(quest.locations.offer.map(({ id }) => id).filter((id): id is string => Boolean(id)));
      expect(actual, `Quest "${quest.id}" has different offer point IDs`).toEqual(sortedUnique(expected));
    }
  });

  it("represents every game pickup point as either pickup or an offer/start location", () => {
    for (const quest of quests) {
      const mission = gameMissions[quest.id];
      if (!mission || mission.kind !== "quest") continue;

      const actual = [
        ...(quest.locations.pickup ? [quest.locations.pickup.id] : []),
        ...quest.locations.offer.map(({ id }) => id)
      ].filter((id): id is string => Boolean(id));

      if (mission.pickupPoint) {
        expect(actual, `Quest "${quest.id}" does not contain game pickup point "${mission.pickupPoint}"`).toContain(mission.pickupPoint);
      } else {
        expect(quest.locations.pickup, `Quest "${quest.id}" has a pickup point absent from the game XML`).toBeNull();
      }
    }
  });

  it("matches game finish points in both directions", () => {
    for (const quest of quests) {
      const mission = gameMissions[quest.id];
      if (!mission || mission.kind !== "quest") continue;

      expect(quest.locations.finish.id ?? null, `Quest "${quest.id}" has a different finish point`)
        .toBe(mission.finishPoint ?? null);
    }
  });

  it("matches the game's parentFor activation links", () => {
    for (const quest of quests) {
      if (gameMissions[quest.id]?.kind !== "quest") continue;

      const expected = sortedUnique(
        Object.entries(gameMissions)
          .filter(([, mission]) => mission.parent?.mission === quest.id)
          .map(([childId]) => childId)
      );
      const actual = quest.parentFor ? [quest.parentFor] : [];
      expect(sortedUnique(actual), `Quest "${quest.id}" has different parentFor links`).toEqual(expected);
    }
  });

  it("includes all mission-based game requirements among tracker blockers", () => {
    for (const quest of quests) {
      const mission = gameMissions[quest.id];
      if (!mission || mission.kind !== "quest") continue;

      const requiredQuestIds = flattenRequirements(mission.requirements)
        .filter(({ type }) => type !== "PlayerInformedAboutMissionRequirement")
        .map(({ attributes }) => attributes.mission)
        .filter((id): id is string => Boolean(id));
      const actualBlockers = questBlockerIds(quest);

      for (const requiredId of requiredQuestIds) {
        expect(actualBlockers, `Quest "${quest.id}" is missing game blocker "${requiredId}"`).toContain(requiredId);
      }
    }
  });

  it("keeps inferred tracker-only blockers explicit and reviewed", () => {
    const actual: Record<string, string[]> = {};

    for (const quest of quests) {
      const mission = gameMissions[quest.id];
      if (!mission || mission.kind !== "quest") continue;

      const gameBlockers = new Set(
        flattenRequirements(mission.requirements)
          .filter(({ type }) => type !== "PlayerInformedAboutMissionRequirement")
          .map(({ attributes }) => attributes.mission)
          .filter((id): id is string => Boolean(id))
      );
      if (mission.parent) gameBlockers.add(mission.parent.mission);

      const extraBlockers = sortedUnique(questBlockerIds(quest).filter((id) => !gameBlockers.has(id)));
      if (extraBlockers.length > 0) actual[quest.id] = extraBlockers;
    }

    const expected = Object.fromEntries(
      trackerOnlyBlockers.map(({ missionId, blockers }) => [missionId, blockers])
    );

    expect(actual).toEqual(expected);
  });

  it("resolves all information-event dependencies without treating them as quests", () => {
    for (const [questId, mission] of Object.entries(gameMissions)) {
      for (const requirement of flattenRequirements(mission.requirements).filter(({ type }) => type === "PlayerInformedAboutMissionRequirement")) {
        const infoMissionId = requirement.attributes.mission;
        expect(infoMissionId, `Quest "${questId}" has an information requirement without a mission ID`).toBeTruthy();
        const infoMission = infoMissionId ? gameMissions[infoMissionId] : undefined;
        expect(infoMission, `Quest "${questId}" references missing information event "${infoMissionId}"`).toBeDefined();
        expect(infoMission?.kind, `Requirement target "${infoMissionId}" should be classified as an info event`).toBe("info");
      }
    }
  });

  it("keeps every referenced tracker location in the game mission-point catalog", () => {
    const knownPointIds = new Set([...Object.keys(missionPoints), ...Object.keys(storyPoints)]);

    for (const quest of quests) {
      const locations = [
        ...quest.locations.offer,
        ...(quest.locations.pickup ? [quest.locations.pickup] : []),
        quest.locations.finish
      ];
      for (const location of locations) {
        if (!location.id) continue;
        expect(knownPointIds.has(location.id), `Quest "${quest.id}" references unknown point "${location.id}"`).toBe(true);
      }
    }
  });

  it("keeps all game point IDs mapped or explicitly recorded for manual mapping", () => {
    const knownPointIds = new Set(Object.keys(missionPoints));
    const referencedPointIds = new Set(Object.values(gameMissions).flatMap((mission) => [
      ...mission.offerPoints,
      ...mission.channels.flatMap(({ points }) => points),
      ...mission.points.map(({ name }) => name),
      ...(mission.pickupPoint ? [mission.pickupPoint] : []),
      ...(mission.finishPoint ? [mission.finishPoint] : [])
    ]));
    const unmapped = sortedUnique([...referencedPointIds].filter((id) => !knownPointIds.has(id)));

    expect(unmapped).toEqual(unmappedGamePoints);
  });
});

describe("game data not yet represented by the tracker model", () => {
  it("keeps non-completion requirements visible as an explicit review backlog", () => {
    const actual = Object.entries(gameMissions).flatMap(([missionId, mission]) => {
      interface RequirementReviewEntry {
        missionId: string
        path: string[]
        type: GameRequirement["type"]
        attributes: GameRequirement["attributes"]
      }

      const collect = (requirements: readonly GameRequirement[], parentPath: readonly string[] = []
      ): RequirementReviewEntry[] =>
        requirements.flatMap<RequirementReviewEntry>((requirement) => {
          const path = [...parentPath, requirement.type];

          const row: RequirementReviewEntry[] =
            requirement.type === "MissionCompleteRequirement" ?
              [] :
              [{ missionId, path, type: requirement.type, attributes: requirement.attributes }];

          return [...row, ...collect(requirement.children ?? [], path)];
        });
      return collect(mission.requirements);
    });

    expect(actual).toEqual(unmappedGameRequirements);
  });

  it("keeps organizer metadata not yet represented in Quest as an explicit review backlog", () => {
    const actual = Object.entries(gameMissions).flatMap(([missionId, mission]) => {
      const { organizer } = mission;
      if (!organizer) return [];

      const row: Record<string, unknown> = { missionId };
      if (organizer.attributes.customer) row.customer = organizer.attributes.customer;
      if (organizer.attributes.customer_npc) row.customer_npc = organizer.attributes.customer_npc;
      if (organizer.importance !== undefined) row.importance = organizer.importance;
      if (organizer.reward) row.reward = organizer.reward;
      if (organizer.forfeit) row.forfeit = organizer.forfeit;
      if (organizer.periods.length) row.periods = organizer.periods;
      if (organizer.failureConditions.length) row.failureConditions = organizer.failureConditions;
      return Object.keys(row).length > 1 ? [row] : [];
    });

    expect(actual).toEqual(unmappedGameOrganizer);
  });
});

describe("game data localizations", () => {
  it("uses unique override entries", () => {
    expect(new Set(questTextOverrides.map(textOverrideKey)).size).toBe(questTextOverrides.length);
  });

  it("uses all override entries", () => {
    const localizations = localizationsJson as Record<string, { title?: string, giver?: string }>;
    const usedOverrides = new Set<string>();

    for (const quest of quests) {
      const localization = localizations[quest.id];
      if (!localization) continue;
      if (!isRecord(localization)) throw new TypeError(`Expected localization object for quest "${quest.id}".`);

      for (const field of ["title", "giver"] as const satisfies readonly TextField[]) {
        const inGame = localization[field];
        if (inGame === undefined) continue;
        const formatted = normalizeText(quest[field]);
        const override = questTextOverrides.find((entry) =>
          entry.field === field &&
          normalizeText(entry.formatted) === formatted &&
          normalizeText(entry.inGame) === normalizeText(inGame)
        );
        if (override && formatted !== normalizeText(inGame)) usedOverrides.add(textOverrideKey(override));
      }
    }

    const unused = questTextOverrides.filter((override) => !usedOverrides.has(textOverrideKey(override)));
    expect(unused, "Unused localization overrides found").toEqual([]);
  });

  it("matches all quest titles and givers except documented formatting overrides", () => {
    const localizations = localizationsJson as Record<string, { title?: string, giver?: string }>;
    const overrideKeys = new Set(questTextOverrides.map(textOverrideKey));
    const unexpected: { questId: string, field: TextField, formatted: string, inGame: string }[] = [];

    for (const quest of quests) {
      const localization = localizations[quest.id];
      if (!localization) continue;
      if (!isRecord(localization)) throw new TypeError(`Expected localization object for quest "${quest.id}".`);

      for (const field of ["title", "giver"] as const satisfies readonly TextField[]) {
        const value = localization[field];
        if (value === undefined) continue;
        const formatted = normalizeText(quest[field]);
        const inGame = normalizeText(value);
        if (formatted === inGame) continue;

        const key = textOverrideKey({ field, formatted, inGame });
        if (!overrideKeys.has(key)) unexpected.push({ questId: quest.id, field, formatted, inGame });
      }
    }

    expect(unexpected, "Unexpected localization differences found").toEqual([]);
  });
});
