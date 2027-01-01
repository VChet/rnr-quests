import { SPSVDecodeError } from "@/classes/SPSVDecodeError";
import { attribute, child, children, firstChild, parseBoolean, parseNumber, parseXml } from "../xml";
import { getMissionType } from "./missions";
import type {
  DecodedSave,
  GameDate,
  GameDateFields,
  MissionLogEntry,
  MissionPriority,
  NewspaperBigRaceAnnouncement,
  NewspaperTender,
  SaveJournalEntry,
  SaveJournalMacro,
  SPSVSectionInfo
} from "./types";

export function parseSaveXML(xml: string, fileSize: number, sections: SPSVSectionInfo[]): DecodedSave {
  if (/<!DOCTYPE/i.test(xml)) throw new SPSVDecodeError("DOCTYPE declarations are not supported in save XML.");

  let document;
  try {
    document = parseXml(xml, "embedded RnRSave XML");
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new SPSVDecodeError(`The embedded RnRSave XML document is malformed: ${message}`);
  }

  const rootNames = Object.keys(document);
  const [rootName] = rootNames;
  if (!rootName || rootNames.length !== 1) throw new SPSVDecodeError("The embedded RnRSave XML document is malformed.");
  if (rootName !== "RnRSave") throw new SPSVDecodeError(`Unexpected XML root element: ${rootName}.`);
  const root = document[rootName];

  const missions = child(root, "missions");
  const missionLog = parseMissionLog(child(root, "missionslog"));
  const finishedMissionIds = parseStringList(child(missions, "finishedmissions"));
  const activeMissionPool = parseStringList(child(missions, "activemissions"));
  const journal = parseJournal(child(root, "journal"));
  const newspaper = parseNewspaper(child(root, "newspaper"));
  const bigRace = parseBigRace(child(root, "bigrace"));
  const missionPriorities = parseMissionPriorities(child(missions, "missionspriorities"));
  const scenarioFlags = parseScenarioFlags(child(root, "scenario_flags"));
  const storyMissionsCompleted = missionLog.filter((entry) => entry.type === "story" && entry.completed).length;
  const sideMissionsCompleted = finishedMissionIds.filter((id) => getMissionType(id) === "side").length;

  const statistics = { sideMissionsCompleted, storyMissionsCompleted };

  return {
    format: "Rig'n'Roll SPSV",
    saveVersion: attribute(root, "version"),
    fileSize,
    sections,
    scenarioFlags,
    activeMissionPool,
    missionPriorities,
    finishedMissionIds,
    missionLog,
    journal,
    newspaper,
    bigRace,
    statistics
  };
}

function parseMissionLog(parent: unknown): MissionLogEntry[] {
  return children(parent, "element").flatMap((entry) => {
    const id = attribute(child(entry, "string"), "value");
    const eventContainer = child(entry, "element");
    if (!id || !eventContainer) return [];
    const events = children(eventContainer, "string")
      .map((event) => attribute(event, "value"))
      .filter((value): value is string => value !== null);
    return [{ id, type: getMissionType(id), events, completed: events.includes("MISSION_COMPLETE") }];
  });
}

function parseJournal(parent: unknown): SaveJournalEntry[] {
  return children(parent, "journalElement").map((entry) => {
    const nestedEntry = child(entry, "journalElement");
    const dateNode = child(entry, "date") ?? child(nestedEntry, "date");
    const coreTime = child(dateNode, "coretime") ?? child(nestedEntry, "coretime");
    const body = child(entry, "macrosBody");
    const macros: SaveJournalMacro[] = children(body, "macro").map((macro) => {
      const valueNode = firstChild(macro);
      return {
        key: attribute(macro, "key") ?? "",
        namespace: attribute(valueNode, "namespace"),
        locref: attribute(valueNode, "locref"),
        value: attribute(valueNode, "value"),
        simpleText: attribute(valueNode, "macrosBodySimple")
      };
    });
    return {
      date: parseGameDate(coreTime),
      namespace: attribute(body, "namespace"),
      locref: attribute(body, "locref"),
      macros
    };
  });
}

function parseMissionPriorities(parent: unknown): MissionPriority[] {
  return children(parent, "element").flatMap((entry) => {
    const missionId = attribute(child(entry, "string"), "value");
    const priority = parseNumber(attribute(child(entry, "int"), "value"));
    return missionId !== null && priority !== null ? [{ missionId, priority }] : [];
  });
}

function parseNewspaper(parent: unknown): DecodedSave["newspaper"] {
  const tenders: NewspaperTender[] = children(parent, "newspaper_tender").map((entry) => ({
    date: parseDateAttributes(entry),
    destination: attribute(entry, "destination"),
    multiplier: parseNumber(attribute(entry, "multiplier")),
    bases: parseStringList(child(entry, "bases"))
  }));

  const raceContainer = child(parent, "newspaper_bigrace");
  const bigRaceAnnouncements: NewspaperBigRaceAnnouncement[] = children(raceContainer, "newspaper_bigrace_announce_article").map((entry) => ({
    seriesId: attribute(entry, "seriesid"),
    source: attribute(entry, "source"),
    destination: attribute(entry, "destination"),
    leagueId: parseNumber(attribute(entry, "leagueid")),
    stageId: parseNumber(attribute(entry, "stageid")),
    prizeMoney: parseNumber(attribute(entry, "money")),
    rating: parseNumber(attribute(entry, "rating")),
    date: parseDateAttributes(entry)
  }));

  return { tenders, bigRaceAnnouncements };
}

function parseDateAttributes(element: unknown): GameDateFields {
  return {
    year: parseNumber(attribute(element, "year")),
    month: parseNumber(attribute(element, "month")),
    day: parseNumber(attribute(element, "day") ?? attribute(element, "date")),
    hour: parseNumber(attribute(element, "hour")),
    minute: parseNumber(attribute(element, "minuten"))
  };
}

function parseBigRace(parent: unknown): DecodedSave["bigRace"] {
  if (!parent) return null;
  return {
    firstTime: parseBoolean(attribute(parent, "firsttime")) ?? null,
    monsterCupPassed: parseBoolean(attribute(parent, "monstercuppassed")) ?? null,
    seriesHigh: parseNumber(attribute(parent, "seriehigh")),
    seriesLow: parseNumber(attribute(parent, "serieslow")),
    lastScheduled: parseGameDate(child(child(parent, "lasttimescheduled"), "coretime")),
    nextRace: parseGameDate(child(child(parent, "nextrace"), "coretime"))
  };
}

function parseScenarioFlags(parent: unknown): Record<string, boolean | string> {
  const flags: Record<string, boolean | string> = {};
  for (const flag of children(parent, "static_flag")) {
    const name = attribute(flag, "name");
    const value = attribute(flag, "value");
    if (name && value !== null) flags[name] = parseBoolean(value) ?? value;
  }
  return flags;
}

function parseStringList(parent: unknown): string[] {
  return children(parent, "element").flatMap((wrapper) => {
    const value = attribute(child(wrapper, "string"), "value");
    return value === null ? [] : [value];
  });
}

function parseGameDate(element: unknown): GameDate | null {
  if (!element) return null;
  const year = parseNumber(attribute(element, "year"));
  const month = parseNumber(attribute(element, "month"));
  const day = parseNumber(attribute(element, "date"));
  const hour = parseNumber(attribute(element, "hour"));
  const minute = parseNumber(attribute(element, "minuten"));
  if ([year, month, day, hour, minute].some((value) => value === null)) return null;
  return { year: year!, month: month!, day: day!, hour: hour!, minute: minute! };
}
