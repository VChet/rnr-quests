import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import process from "node:process";
import { pathToFileURL } from "node:url";
import {
  asRecords,
  attribute,
  attributes,
  children,
  parseBoolean,
  parseXml,
  type XmlRecord
} from "../../helpers/xml.ts";
import { OUTPUT_PATHS, SOURCE_PATHS } from "./constants.ts";
import type { XmlSourceFile } from "./extract-localizations.ts";

export type GameAction = Record<string, string>;

export interface GameChannel {
  scope: "offer" | "end"
  type: string
  attributes: Record<string, string>
  points: string[]
  phases: {
    appear: GameAction[]
    decline: GameAction[]
    accept: GameAction[]
  }
}

export interface GameRequirement {
  type: string
  attributes: Record<string, string>
  children?: GameRequirement[]
}

export interface GameOrganizer {
  attributes: Record<string, string>
  /** Full parsed organizer element, retained for fields not yet modeled explicitly. */
  source: XmlRecord
  periods: Record<string, string>[]
  failureConditions: { type: string, attributes: Record<string, string> }[]
  type?: string
  importance?: boolean
  customer?: string
  customerNpc?: string
  reward?: Record<string, string>
  forfeit?: Record<string, string>
}

export interface ParentTrigger {
  phase: "appear" | "accept" | "decline"
  channel: string
  npc?: string
}

export interface GameParent {
  mission: string
  triggers: ParentTrigger[]
  deactivateOnFailure: boolean
}

export interface GameMission {
  kind: "quest" | "info"
  attributes: Record<string, string>
  offerPoints: string[]
  channels: GameChannel[]
  requirements: GameRequirement[]
  parentFor: string[]
  startConditions: Record<string, string>[]
  startActions: GameAction[]
  endConditions: Record<string, string>[]
  endActions: GameAction[]
  points: { name: string, finish: boolean }[]
  /** Full parsed XML node, retained so extraction never silently drops unknown game fields. */
  source: XmlRecord
  organizer?: GameOrganizer
  questItem?: {
    attributes: Record<string, string>
    type?: string
  }
  pickupPoint?: string
  finishPoint?: string
  notes?: string
  bounded?: boolean
  dependent?: boolean
  dependByActivation?: boolean
  parent?: GameParent
}

interface RawMission {
  id: string
  mission: GameMission
}

const channelPhases = ["appear", "decline", "accept"] as const;

function unique<T>(values: T[]): T[] {
  return [...new Set(values)];
}

function singlePoint(values: string[], field: string): string | undefined {
  const points = unique(values);
  if (points.length > 1) throw new Error(`Expected at most one ${field}, found: ${points.join(", ")}`);
  return points[0];
}

function actionAttributes(node: unknown): GameAction[] {
  return asRecords(children(node, "action")).map(attributes);
}

function toGameChannel(channel: XmlRecord, scope: GameChannel["scope"]): GameChannel {
  const channelAttributes = attributes(channel);
  const type = channelAttributes.name ?? channelAttributes.type;
  if (!type) throw new Error("Encountered an infochannel without a name or type.");

  const phases = Object.fromEntries(
    channelPhases.map((phase) => [phase, children(channel, phase).flatMap(actionAttributes)])
  ) as GameChannel["phases"];

  const points = asRecords(children(channel, "point"))
    .map((point) => attribute(point, "name"))
    .filter((name): name is string => name !== null);

  return {
    scope,
    type,
    attributes: channelAttributes,
    points: unique(points),
    phases
  };
}

function toChannels(mission: XmlRecord): GameChannel[] {
  const offerChannels = children(mission, "channels")
    .flatMap((container) => asRecords(children(container, "infochannel")))
    .map((channel) => toGameChannel(channel, "offer"));

  const endChannels = asRecords(children(mission, "end"))
    .flatMap((end) => children(end, "channels"))
    .flatMap((container) => asRecords(children(container, "infochannel")))
    .map((channel) => toGameChannel(channel, "end"));

  return [...offerChannels, ...endChannels];
}

function toRequirement(type: string, node: XmlRecord): GameRequirement {
  const nested = Object.entries(node)
    .filter(([name]) => !name.startsWith("#") && !name.startsWith("@_"))
    .flatMap(([childType, value]) => asRecords(value).map((entry) => toRequirement(childType, entry)));

  return {
    type,
    attributes: attributes(node),
    ...(nested.length ? { children: nested } : {})
  };
}

function toRequirements(mission: XmlRecord): GameRequirement[] {
  return children(mission, "req").flatMap((requirementGroup) => {
    if (typeof requirementGroup !== "object" || requirementGroup === null || Array.isArray(requirementGroup)) return [];
    return Object.entries(requirementGroup)
      .filter(([name]) => !name.startsWith("#") && !name.startsWith("@_"))
      .flatMap(([type, value]) => asRecords(value).map((entry) => toRequirement(type, entry)));
  });
}

function toQuestItem(mission: XmlRecord): GameMission["questItem"] {
  const [item] = asRecords(children(mission, "quest_item"));
  if (!item) return undefined;

  const itemAttributes = attributes(item);
  const type = Object.keys(itemAttributes).find((key) => key !== "place" && key !== "model");
  return {
    ...(type ? { type } : {}),
    attributes: itemAttributes
  };
}

function toMissionPhaseData(mission: XmlRecord, phaseName: "start" | "end"): {
  conditions: Record<string, string>[]
  actions: GameAction[]
} {
  const phases = asRecords(children(mission, phaseName));
  return {
    conditions: phases.flatMap((phase) => asRecords(children(phase, "cond")).map(attributes)),
    actions: phases.flatMap(actionAttributes)
  };
}

function toOrganizer(element: XmlRecord): GameOrganizer {
  const sourceAttributes = attributes(element);
  const [reward] = asRecords(children(element, "reward"));
  const [forfeit] = asRecords(children(element, "forfeit"));
  const periods = asRecords(children(element, "periods")).map(attributes);
  const failureTags = ["fail_timeout_pickup", "fail_timeout_complete", "fail_damaged", "decline"] as const;
  const failureConditions = failureTags.flatMap((type) =>
    asRecords(children(element, type)).map((entry) => ({ type, attributes: attributes(entry) }))
  );
  const importance = parseBoolean(sourceAttributes.importance);

  return {
    attributes: sourceAttributes,
    ...(sourceAttributes.type ? { type: sourceAttributes.type } : {}),
    ...(importance !== undefined ? { importance } : {}),
    ...(sourceAttributes.customer ? { customer: sourceAttributes.customer } : {}),
    ...(sourceAttributes.customer_npc ? { customerNpc: sourceAttributes.customer_npc } : {}),
    ...(reward ? { reward: attributes(reward) } : {}),
    ...(forfeit ? { forfeit: attributes(forfeit) } : {}),
    periods,
    failureConditions,
    source: element
  };
}

function parseOrganizers(files: readonly XmlSourceFile[]): Map<string, GameOrganizer> {
  const organizers = new Map<string, GameOrganizer>();

  for (const { file, xml } of files) {
    const parsed = parseXml(xml, file);
    const root = parsed.org;
    if (!root) throw new Error(`Expected an <org> root element in ${file}.`);

    for (const element of asRecords(children(root, "element"))) {
      const id = attribute(element, "name");
      if (!id) throw new Error(`Found an organizer entry without a name in ${file}.`);
      if (organizers.has(id)) throw new Error(`Duplicate organizer entry "${id}" found in ${file}.`);
      organizers.set(id, toOrganizer(element));
    }
  }

  return organizers;
}

function toRawMission(node: XmlRecord): RawMission {
  const id = attribute(node, "name");
  if (!id) throw new Error("Encountered a mission without a name attribute.");

  const channels = toChannels(node);
  const offerPoints = unique(channels
    .filter(({ scope }) => scope === "offer")
    .flatMap(({ points }) => points));

  const pickupPoint = singlePoint(
    asRecords(children(node, "quest_item"))
      .map((item) => attribute(item, "place"))
      .filter((place): place is string => place !== null),
    `pickup point of mission "${id}"`
  );

  const finishPoint = singlePoint(
    asRecords(children(node, "point"))
      .filter((point) => Object.hasOwn(point, "@_finish"))
      .map((point) => attribute(point, "name"))
      .filter((name): name is string => name !== null),
    `finish point of mission "${id}"`
  );

  const parentFor = unique(children(node, "dependences")
    .flatMap((dependences) => asRecords(children(dependences, "parentFor")))
    .map((parent) => attribute(parent, "mission"))
    .filter((mission): mission is string => mission !== null));

  const rawAttributes = attributes(node);
  const startData = toMissionPhaseData(node, "start");
  const endData = toMissionPhaseData(node, "end");
  const questItem = toQuestItem(node);
  const boolFields = {
    bounded: parseBoolean(rawAttributes.bounded),
    dependent: parseBoolean(rawAttributes.depend),
    dependByActivation: parseBoolean(rawAttributes.dependByActivation)
  };
  const points = asRecords(children(node, "point")).flatMap((point) => {
    const name = attribute(point, "name");
    return name === null ? [] : [{ name, finish: Object.hasOwn(point, "@_finish") }];
  });
  const mission: GameMission = {
    kind: "info",
    attributes: rawAttributes,
    offerPoints,
    channels,
    requirements: toRequirements(node),
    parentFor,
    startConditions: startData.conditions,
    startActions: startData.actions,
    endConditions: endData.conditions,
    endActions: endData.actions,
    points,
    source: node,
    ...(questItem ? { questItem } : {}),
    ...(pickupPoint ? { pickupPoint } : {}),
    ...(finishPoint ? { finishPoint } : {}),
    ...(rawAttributes.description ? { notes: rawAttributes.description } : {}),
    ...(boolFields.bounded !== undefined ? { bounded: boolFields.bounded } : {}),
    ...(boolFields.dependent !== undefined ? { dependent: boolFields.dependent } : {}),
    ...(boolFields.dependByActivation !== undefined ? { dependByActivation: boolFields.dependByActivation } : {})
  };

  return { id, mission };
}

function hasAction(action: GameAction, name: string, targetId: string): boolean {
  const isNamedAction = Object.hasOwn(action, name) || action.type === name || action.name === name;
  const target = action.mission ?? (action.name === name ? undefined : action.name);

  // `name="this"` starts the mission whose channel contains the action.
  // A child declared in <parentFor> is only triggered by an action naming that child.
  return isNamedAction && target === targetId;
}

function findParent(childId: string, parents: RawMission[]): GameParent | undefined {
  const candidates = parents.filter(({ mission }) => mission.parentFor.includes(childId));
  if (candidates.length > 1) {
    throw new Error(`Mission "${childId}" has multiple parent missions: ${candidates.map(({ id }) => id).join(", ")}`);
  }

  const [parent] = candidates;
  if (!parent) return undefined;

  const triggerMap = new Map<string, ParentTrigger>();
  for (const channel of parent.mission.channels.filter(({ scope }) => scope === "end")) {
    for (const phase of channelPhases) {
      for (const action of channel.phases[phase]) {
        if (!hasAction(action, "startmission", childId)) continue;
        const trigger: ParentTrigger = {
          phase,
          channel: channel.type,
          ...(channel.attributes.npc ? { npc: channel.attributes.npc } : {})
        };
        triggerMap.set(JSON.stringify(trigger), trigger);
      }
    }
  }
  const triggers = [...triggerMap.values()];

  const failureActions = [
    ...parent.mission.endActions,
    ...parent.mission.channels
      .filter(({ scope }) => scope === "end")
      .flatMap((channel) => channel.phases.decline)
  ];
  const deactivateOnFailure = failureActions.some((action) => hasAction(action, "deactivatemission", childId));

  return { mission: parent.id, triggers, deactivateOnFailure };
}

function linkParents(missions: RawMission[]): void {
  const ids = new Set(missions.map(({ id }) => id));
  for (const { id, mission } of missions) {
    for (const childId of mission.parentFor) {
      if (!ids.has(childId)) throw new Error(`Mission "${id}" references unknown child mission "${childId}".`);
    }
  }

  for (const { id, mission } of missions) {
    const parent = findParent(id, missions);
    if (parent) mission.parent = parent;
  }
}

export function parseMissionFiles(
  missionFiles: readonly XmlSourceFile[],
  organizerFiles: readonly XmlSourceFile[]
): Record<string, GameMission> {
  const organizers = parseOrganizers(organizerFiles);
  const missions = new Map<string, RawMission>();

  for (const { file, xml } of missionFiles) {
    const parsed = parseXml(xml, file);
    if (!parsed.missions) throw new Error(`Expected a <missions> root element in ${file}.`);

    for (const node of asRecords(children(parsed.missions, "mission"))) {
      const rawMission = toRawMission(node);
      if (missions.has(rawMission.id)) throw new Error(`Duplicate mission ID "${rawMission.id}" found in ${file}.`);
      const organizer = organizers.get(attribute(node, "org") ?? rawMission.id);
      if (!organizer) {
        throw new Error(`Mission "${rawMission.id}" has no matching organizer entry.`);
      }
      rawMission.mission.organizer = organizer;
      rawMission.mission.kind = organizer.type ? "quest" : "info";
      missions.set(rawMission.id, rawMission);
    }
  }

  for (const id of organizers.keys()) {
    if (!missions.has(id)) throw new Error(`Organizer entry "${id}" has no matching mission.`);
  }

  const result = [...missions.values()];
  linkParents(result);
  return Object.fromEntries(result.map(({ id, mission }) => [id, mission]));
}

async function readSources(directory: string, suffix: string): Promise<XmlSourceFile[]> {
  const files = (await readdir(directory)).filter((file) => file.endsWith(suffix)).sort();
  return Promise.all(files.map(async (file) => ({
    file,
    xml: await readFile(resolve(directory, file), "utf8")
  })));
}

export async function parseGameMissions(): Promise<Record<string, GameMission>> {
  const [missionFiles, organizerFiles] = await Promise.all([
    readSources(SOURCE_PATHS.missions, "_missions.xml"),
    readSources(SOURCE_PATHS.missions, "_organizer.xml")
  ]);
  return parseMissionFiles(missionFiles, organizerFiles);
}

export async function extractMissions(): Promise<void> {
  const result = await parseGameMissions();
  await mkdir(OUTPUT_PATHS.directory, { recursive: true });
  await writeFile(OUTPUT_PATHS.missions, `${JSON.stringify(result, null, 2)}\n`, "utf8");

  const infoMissionIds = Object.entries(result)
    .filter(([, mission]) => mission.kind === "info")
    .map(([id]) => id);
  await writeFile(OUTPUT_PATHS.infoMissionIds, `${JSON.stringify(infoMissionIds, null, 2)}\n`, "utf8");
  console.info(`Extracted ${Object.keys(result).length} missions and ${infoMissionIds.length} info events.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  extractMissions().catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  });
}
