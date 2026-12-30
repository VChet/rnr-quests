import { XMLParser, XMLValidator } from "fast-xml-parser";
import { toArray } from "@/helpers/format";
import { getMissionType } from "./missions";
import { SPSVDecodeError } from "./SPSVDecodeError";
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

type XmlValue = string | XmlNode | XmlValue[];
interface XmlNode {
  [key: string]: XmlValue
}

const ATTRIBUTE_PREFIX = "@_";
const parser = new XMLParser({
  ignoreAttributes: false,
  ignoreDeclaration: true,
  attributeNamePrefix: ATTRIBUTE_PREFIX,
  parseTagValue: false,
  parseAttributeValue: false,
  trimValues: false
});

export function parseSaveXML(xml: string, fileSize: number, sections: SPSVSectionInfo[]): DecodedSave {
  if (/<!DOCTYPE/i.test(xml)) throw new SPSVDecodeError("DOCTYPE declarations are not supported in save XML.");

  // fast-xml-validator pulls Node-only Buffer code into browser builds
  const validationResult = XMLValidator.validate(xml, { allowBooleanAttributes: true }); // eslint-disable-line ts/no-deprecated
  if (validationResult !== true) {
    const { msg, line, col } = validationResult.err;
    throw new SPSVDecodeError(`The embedded RnRSave XML document is malformed: ${msg} (line ${line}, column ${col}).`);
  }
  const document = parser.parse(xml);
  const rootNames = Object.keys(document);
  const [rootName] = rootNames;
  if (rootNames.length !== 1) throw new SPSVDecodeError("The embedded RnRSave XML document is malformed.");
  if (rootName !== "RnRSave") throw new SPSVDecodeError(`Unexpected XML root element: ${rootName}.`);
  const root = document[rootName]!;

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
    saveVersion: getAttribute(root, "version"),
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

function parseMissionLog(parent: XmlValue | null): MissionLogEntry[] {
  return children(parent, "element").flatMap((entry) => {
    const id = getAttribute(child(entry, "string"), "value");
    const eventContainer = child(entry, "element");
    if (!id || !eventContainer) return [];
    const events = children(eventContainer, "string")
      .map((event) => getAttribute(event, "value"))
      .filter((value): value is string => value !== null);
    return [{ id, type: getMissionType(id), events, completed: events.includes("MISSION_COMPLETE") }];
  });
}

function parseJournal(parent: XmlValue | null): SaveJournalEntry[] {
  return children(parent, "journalElement").map((entry) => {
    const nestedEntry = child(entry, "journalElement");
    const dateNode = child(entry, "date") ?? child(nestedEntry, "date");
    const coreTime = child(dateNode, "coretime") ?? child(nestedEntry, "coretime");
    const body = child(entry, "macrosBody");
    const macros: SaveJournalMacro[] = children(body, "macro").map((macro) => {
      const valueNode = firstChild(macro);
      return {
        key: getAttribute(macro, "key") ?? "",
        namespace: getAttribute(valueNode, "namespace"),
        locref: getAttribute(valueNode, "locref"),
        value: getAttribute(valueNode, "value"),
        simpleText: getAttribute(valueNode, "macrosBodySimple")
      };
    });
    return {
      date: parseGameDate(coreTime),
      namespace: getAttribute(body, "namespace"),
      locref: getAttribute(body, "locref"),
      macros
    };
  });
}

function parseMissionPriorities(parent: XmlValue | null): MissionPriority[] {
  return children(parent, "element").flatMap((entry) => {
    const missionId = getAttribute(child(entry, "string"), "value");
    const priority = parseNumber(getAttribute(child(entry, "int"), "value"));
    return missionId !== null && priority !== null ? [{ missionId, priority }] : [];
  });
}

function parseNewspaper(parent: XmlValue | null): DecodedSave["newspaper"] {
  const tenders: NewspaperTender[] = children(parent, "newspaper_tender").map((entry) => ({
    date: parseDateAttributes(entry),
    destination: getAttribute(entry, "destination"),
    multiplier: parseNumber(getAttribute(entry, "multiplier")),
    bases: parseStringList(child(entry, "bases"))
  }));

  const raceContainer = child(parent, "newspaper_bigrace");
  const bigRaceAnnouncements: NewspaperBigRaceAnnouncement[] = children(raceContainer, "newspaper_bigrace_announce_article").map((entry) => ({
    seriesId: getAttribute(entry, "seriesid"),
    source: getAttribute(entry, "source"),
    destination: getAttribute(entry, "destination"),
    leagueId: parseNumber(getAttribute(entry, "leagueid")),
    stageId: parseNumber(getAttribute(entry, "stageid")),
    prizeMoney: parseNumber(getAttribute(entry, "money")),
    rating: parseNumber(getAttribute(entry, "rating")),
    date: parseDateAttributes(entry)
  }));

  return { tenders, bigRaceAnnouncements };
}

function parseDateAttributes(element: XmlValue): GameDateFields {
  return {
    year: parseNumber(getAttribute(element, "year")),
    month: parseNumber(getAttribute(element, "month")),
    day: parseNumber(getAttribute(element, "day") ?? getAttribute(element, "date")),
    hour: parseNumber(getAttribute(element, "hour")),
    minute: parseNumber(getAttribute(element, "minuten"))
  };
}

function parseBigRace(parent: XmlValue | null): DecodedSave["bigRace"] {
  if (!parent) return null;
  return {
    firstTime: parseBoolean(getAttribute(parent, "firsttime")),
    monsterCupPassed: parseBoolean(getAttribute(parent, "monstercuppassed")),
    seriesHigh: parseNumber(getAttribute(parent, "seriehigh")),
    seriesLow: parseNumber(getAttribute(parent, "serieslow")),
    lastScheduled: parseGameDate(child(child(parent, "lasttimescheduled"), "coretime")),
    nextRace: parseGameDate(child(child(parent, "nextrace"), "coretime"))
  };
}

function parseScenarioFlags(parent: XmlValue | null): Record<string, boolean | string> {
  const flags: Record<string, boolean | string> = {};
  for (const flag of children(parent, "static_flag")) {
    const name = getAttribute(flag, "name");
    const value = getAttribute(flag, "value");
    if (name && value !== null) flags[name] = parseBoolean(value) ?? value;
  }
  return flags;
}

function parseStringList(parent: XmlValue | null): string[] {
  return children(parent, "element").flatMap((wrapper) => {
    const value = getAttribute(child(wrapper, "string"), "value");
    return value === null ? [] : [value];
  });
}

function parseGameDate(element: XmlValue | null): GameDate | null {
  if (!element) return null;
  const year = parseNumber(getAttribute(element, "year"));
  const month = parseNumber(getAttribute(element, "month"));
  const day = parseNumber(getAttribute(element, "date"));
  const hour = parseNumber(getAttribute(element, "hour"));
  const minute = parseNumber(getAttribute(element, "minuten"));
  if ([year, month, day, hour, minute].some((value) => value === null)) return null;
  return { year: year!, month: month!, day: day!, hour: hour!, minute: minute! };
}

function parseNumber(value: string | null): number | null {
  if (value === null || value.trim() === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function parseBoolean(value: string | null): boolean | null {
  if (value === "true") return true;
  if (value === "false") return false;
  return null;
}

function isXmlNode(value: XmlValue | null): value is XmlNode {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function child(parent: XmlValue | null, tagName: string): XmlValue | null {
  const value = isXmlNode(parent) ? parent[tagName] : undefined;
  return Array.isArray(value) ? value[0] ?? null : value ?? null;
}

function children(parent: XmlValue | null, tagName: string): XmlValue[] {
  const value = isXmlNode(parent) ? parent[tagName] : undefined;
  return value === undefined ? [] : toArray(value);
}

function firstChild(parent: XmlValue | null): XmlValue | null {
  if (!isXmlNode(parent)) return null;
  for (const [name, value] of Object.entries(parent)) {
    if (name.startsWith(ATTRIBUTE_PREFIX) || name.startsWith("#")) continue;
    return Array.isArray(value) ? value[0] ?? null : value;
  }
  return null;
}

function decodeString(payload: string) {
  return payload.replace(
    /&#(?:x([0-9a-f]+)|(\d+));/gi,
    (_, hex, dec) => String.fromCodePoint(Number.parseInt(hex ?? dec, hex ? 16 : 10))
  );
}

function getAttribute(element: XmlValue | null, name: string): string | null {
  if (!isXmlNode(element)) return null;
  const value = element[`${ATTRIBUTE_PREFIX}${name}`];
  return typeof value === "string" ? decodeString(value) : null;
}
