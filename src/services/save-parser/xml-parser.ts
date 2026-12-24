import { XMLParser } from "fast-xml-parser";
import { SyntaxValidator } from "fast-xml-validator";
import { SpsvDecodeError } from "./errors";
import type {
  AlbumEntry,
  DecodedSave,
  GameDate,
  GameDateFields,
  MissionKind,
  MissionLogEntry,
  MissionOrderLink,
  MissionPriority,
  NewspaperBigRaceAnnouncement,
  NewspaperTender,
  OrderTypeSummary,
  RatingEntry,
  RewardData,
  SaveJournalEntry,
  SaveJournalMacro,
  SaveOrder,
  SpsvSectionInfo
} from "./types";

type XmlValue = string | XmlNode | XmlValue[];
interface XmlNode {
  [key: string]: XmlValue
}

const ATTRIBUTE_PREFIX = "@_";
const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: ATTRIBUTE_PREFIX,
  parseTagValue: false,
  parseAttributeValue: false,
  trimValues: false
});

export function parseSaveXml(xml: string, fileSize: number, sections: SpsvSectionInfo[]): DecodedSave {
  if (/<!DOCTYPE/i.test(xml)) throw new SpsvDecodeError("DOCTYPE declarations are not supported in save XML.");

  let document: Record<string, XmlValue>;
  try {
    SyntaxValidator.validate(xml, { allowBooleanAttributes: true, multipleRoots: false });
    document = parser.parse(xml);
  } catch (error) {
    if (error instanceof Error && error.name === "ValidationError") {
      throw new SpsvDecodeError("The embedded RnRSave XML document is malformed.");
    }
    throw error;
  }

  const [rootName] = Object.keys(document);
  if (rootName !== "RnRSave") throw new SpsvDecodeError(`Unexpected XML root element: ${rootName ?? ""}.`);
  const root = document[rootName]!;

  const missions = child(root, "missions");
  const missionLog = parseMissionLog(child(root, "missionslog"));
  const finishedMissionIds = parseStringList(child(missions, "finishedmissions"));
  const activeMissionPool = parseStringList(child(missions, "activemissions"));
  const orders = parseOrders(child(child(root, "organiser"), "items"));
  const journal = parseJournal(child(root, "journal"));
  const album = parseAlbum(child(root, "album"));
  const newspaper = parseNewspaper(child(root, "newspaper"));
  const bigRace = parseBigRace(child(root, "bigrace"));
  const missionPriorities = parseMissionPriorities(child(missions, "missionspriorities"));
  const missionOrderLinks = parseMissionOrderLinks(child(child(root, "organiser"), "missionitems"));
  const ratings = parseRatings(child(root, "rating_system"));
  const scenarioFlags = parseScenarioFlags(child(root, "scenario_flags"));
  const scenarioVariables = parseAttributeFlags(child(root, "staticscenariovariables"));
  const storyMissionsCompleted = missionLog.filter((entry) => entry.kind === "story" && entry.completed).length;
  const sideMissionsCompleted = finishedMissionIds.filter((id) => classifyMissionId(id) === "side").length;
  const missionCompletionsLogged = missionLog.filter((entry) => entry.completed).length;

  const ordersByType: Record<string, OrderTypeSummary> = {};
  const recordedRewardsByType: Record<string, number> = {};
  let totalRecordedRewards = 0;
  for (const order of orders) {
    const summary = ordersByType[order.type] ?? { count: 0, completed: 0, actualRewards: 0 };
    summary.count += 1;
    if (order.status === "executedMission") summary.completed += 1;
    const reward = order.reward?.actualMoney ?? 0;
    summary.actualRewards += reward;
    totalRecordedRewards += reward;
    recordedRewardsByType[order.type] = (recordedRewardsByType[order.type] ?? 0) + reward;
    ordersByType[order.type] = summary;
  }

  const statistics = {
    standardDeliveries: orders.filter((order) => order.type === "baseDelivery" && order.status === "executedMission").length,
    sideMissionsCompleted,
    storyMissionsCompleted,
    missionCompletionsLogged,
    competitionWins: journal.filter((entry) => entry.locref === "CONTEST FINISH WON").length,
    bigRaceFirstPlaces: journal.filter((entry) =>
      entry.locref === "BIGRACE GOLD 1" && entry.macros.some((macro) => macro.key === "PLACE" && macro.value === "1")
    ).length,
    totalRecordedRewards,
    recordedRewardsByType,
    ordersByType
  };

  const stageValue = getText(child(child(root, "ScenarioStage"), "stage"))?.trim() || null;

  return {
    format: "Rig'n'Roll SPSV",
    saveVersion: getAttribute(root, "version"),
    fileSize,
    sections,
    scenarioStageRaw: stageValue,
    scenarioFlags,
    scenarioVariables,
    activeMissionPool,
    missionPriorities,
    missionOrderLinks,
    finishedMissionIds,
    missionLog,
    orders,
    journal,
    album,
    newspaper,
    bigRace,
    ratings,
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
    return [{ id, kind: classifyMissionId(id), events, completed: events.includes("MISSION_COMPLETE") }];
  });
}

function classifyMissionId(id: string): MissionKind {
  if (/^(?:m\d+|sc\d+)$/i.test(id)) return "story";
  if (id.includes("=")) return "side";
  return "unknown";
}

function parseOrders(parent: XmlValue | null): SaveOrder[] {
  return children(parent, "element").flatMap((wrapper) => {
    const node = child(wrapper, "organisernode");
    if (!node) return [];

    const reward = parseReward(child(node, "reward"));
    const forfeit = parseReward(child(node, "forfeit"));
    const customer = child(node, "customer_quest") ?? child(node, "customer_npc");
    const sourcePoint = getAttribute(node, "startpoint") ?? getAttribute(node, "loadPoint");
    const destinationPoint = getAttribute(node, "finishpoint") ?? getAttribute(node, "completePoint");
    return [{
      id: getAttribute(node, "id"),
      type: getAttribute(node, "type") ?? "unknown",
      status: getAttribute(node, "status"),
      important: parseBoolean(getAttribute(node, "important")),
      description: getAttribute(node, "description") ?? getAttribute(node, "orderdescription"),
      customerName: getAttribute(customer, "customer_name"),
      raceName: getAttribute(node, "racename"),
      sourcePoint,
      pickupPoint: getAttribute(node, "pickuppoint"),
      destinationPoint,
      missionState: parseNumber(getAttribute(node, "mission_state")),
      reward,
      forfeit
    }];
  });
}

function parseReward(element: XmlValue | null): RewardData | null {
  if (!element) return null;
  return {
    estimatedMoney: parseNumber(getAttribute(element, "estimate_money")),
    actualMoney: parseNumber(getAttribute(element, "real_money"))
  };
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

function parseAlbum(parent: XmlValue | null): AlbumEntry[] {
  return children(parent, "albumElement").map((entry) => {
    const value = child(entry, "albumElementValue");
    return {
      date: parseGameDate(child(entry, "coretime")),
      description: getAttribute(value, "albumElementDescr"),
      text: getAttribute(value, "albumElementText"),
      material: getAttribute(value, "albumElementMaterial"),
      unlocked: parseBoolean(getAttribute(value, "albumElement"))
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

function parseMissionOrderLinks(parent: XmlValue | null): MissionOrderLink[] {
  return children(parent, "element").flatMap((entry) => {
    const missionName = getAttribute(entry, "missionname");
    const organiserName = getAttribute(entry, "orgname");
    return missionName !== null && organiserName !== null ? [{ missionName, organiserName }] : [];
  });
}

function parseAttributeFlags(parent: XmlValue | null): Record<string, boolean | string> {
  const flags: Record<string, boolean | string> = {};
  for (const [name, value] of attributes(parent)) {
    flags[name] = parseBoolean(value) ?? value;
  }
  return flags;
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

function parseRatings(parent: XmlValue | null): DecodedSave["ratings"] {
  const liveElement = child(child(parent, "live_rating_system"), "player_rating");
  const live = toRating(liveElement);
  const againstNpcs = children(parent, "npc_rating_system").flatMap((npc) => {
    const rating = toRating(child(npc, "player_rating"));
    return rating ? [rating] : [];
  });
  return { live, againstNpcs };
}

function toRating(element: XmlValue | null): RatingEntry | null {
  if (!element) return null;
  const id = getAttribute(element, "id");
  const rating = parseNumber(getAttribute(element, "rating"));
  return id !== null && rating !== null ? { id, rating } : null;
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

function child(parent: XmlValue | null, tagName: string): XmlValue | null {
  const value = isXmlNode(parent) ? parent[tagName] : undefined;
  return Array.isArray(value) ? value[0] ?? null : value ?? null;
}

function children(parent: XmlValue | null, tagName: string): XmlValue[] {
  const value = isXmlNode(parent) ? parent[tagName] : undefined;
  return value === undefined ? [] : Array.isArray(value) ? value : [value];
}

function firstChild(parent: XmlValue | null): XmlValue | null {
  if (!isXmlNode(parent)) return null;
  for (const [name, value] of Object.entries(parent)) {
    if (name.startsWith(ATTRIBUTE_PREFIX) || name.startsWith("#")) continue;
    return Array.isArray(value) ? value[0] ?? null : value;
  }
  return null;
}

function getAttribute(element: XmlValue | null, name: string): string | null {
  if (!isXmlNode(element)) return null;
  const value = element[`${ATTRIBUTE_PREFIX}${name}`];
  return typeof value === "string" ? value : null;
}

function attributes(element: XmlValue | null): [string, string][] {
  if (!isXmlNode(element)) return [];
  return Object.entries(element).flatMap(([name, value]) => {
    if (!name.startsWith(ATTRIBUTE_PREFIX) || typeof value !== "string") return [];
    return [[name.slice(ATTRIBUTE_PREFIX.length), value]];
  });
}

function getText(value: XmlValue | null): string | null {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value.map((part) => getText(part) ?? "").join("");
  if (!value) return null;
  return Object.entries(value)
    .filter(([name]) => name === "#text" || (!name.startsWith(ATTRIBUTE_PREFIX) && !name.startsWith("#")))
    .map(([, part]) => getText(part) ?? "")
    .join("");
}

function isXmlNode(value: XmlValue | null): value is XmlNode {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
