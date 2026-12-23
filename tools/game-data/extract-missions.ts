import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import process from "node:process";
import { pathToFileURL } from "node:url";
import { XMLParser } from "fast-xml-parser";
import { OUTPUT_PATHS, SOURCE_PATHS } from "./constants.ts";
import { children, isRecord, parseXml, type XmlRecord } from "./utils.ts";

interface Channel {
  type: string
  npcs: string[]
  /** Raw time values from appear actions */
  appearTimes?: string[]
}

interface Parent {
  mission: string
  deactivateOnFailure: boolean
  trigger?: string
  channel?: string
  npc?: string
}

interface Mission {
  offerPoints: string[]
  channels: Channel[]
  pickupPoint?: string
  finishPoint?: string
  notes?: string
  bounded?: boolean
  requiresCompleted?: string[]
  parent?: Parent
}

interface RawChannel {
  type: string
  appearTimes: string[]
  phases: {
    appear: XmlRecord[]
    decline: XmlRecord[]
    accept: XmlRecord[]
  }
  npc?: string
}

interface RawMission {
  id: string
  mission: Mission
  parentFor: string[]
  dependent: boolean
  channels: RawChannel[]
  endActions: XmlRecord[]
}

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
  parseAttributeValue: false,
  trimValues: false
});

function attribute(record: XmlRecord, name: string): string | undefined {
  const value = record[`@_${name}`];
  return typeof value === "string" ? value : undefined;
}

function attributes(record: XmlRecord): XmlRecord {
  return Object.fromEntries(
    Object.entries(record)
      .filter(([key, value]) => key.startsWith("@_") && typeof value === "string")
      .map(([key, value]) => [key.slice(2), value])
  );
}

function unique(values: string[]): string[] {
  return [...new Set(values)];
}

function parseBoolean(value: string | undefined, field: string): boolean | undefined {
  if (value === undefined) return undefined;
  if (value === "true") return true;
  if (value === "false") return false;
  throw new Error(`Unexpected boolean value "${value}" in ${field}.`);
}

function singlePoint(values: string[], field: string): string | undefined {
  const points = unique(values);
  if (points.length > 1) throw new Error(`Expected at most one ${field}, found: ${points.join(", ")}`);
  return points[0];
}

function actionAttributes(node: XmlRecord): XmlRecord[] {
  return children(node, "action").map(attributes);
}

function actionKind(action: XmlRecord): string | undefined {
  return attribute(action, "type") ?? attribute(action, "name");
}

function isAction(action: XmlRecord, kind: string, mission?: string): boolean {
  if (actionKind(action) !== kind) return false;
  return mission === undefined || attribute(action, "mission") === mission;
}

function channelPhase(channel: XmlRecord, phase: string): XmlRecord[] {
  return children(channel, phase);
}

function toRawChannel(channel: XmlRecord): RawChannel {
  const type = attribute(channel, "name") ?? attribute(channel, "type");

  if (!type) throw new Error("Encountered an infochannel without a name or type.");

  const phases = {
    appear: channelPhase(channel, "appear"),
    decline: channelPhase(channel, "decline"),
    accept: channelPhase(channel, "accept")
  };

  const appearTimes = unique([
    ...phases.appear.flatMap((phase) => {
      const directTime = attribute(phase, "time");
      const actionTimes = children(phase, "action")
        .map((action) => attribute(action, "time"))
        .filter((time): time is string => time !== undefined);

      return [
        ...(directTime !== undefined ? [directTime] : []),
        ...actionTimes
      ];
    })
  ]);

  return {
    type,
    npc: attribute(channel, "npc"),
    appearTimes,
    phases: {
      appear: phases.appear.flatMap(actionAttributes),
      decline: phases.decline.flatMap(actionAttributes),
      accept: phases.accept.flatMap(actionAttributes)
    }
  };
}

function toChannels(channels: RawChannel[]): Channel[] {
  const grouped = new Map<string, Channel>();

  for (const channel of channels) {
    // Different appearance times are kept separate to avoid losing information
    const key = JSON.stringify([channel.type, channel.appearTimes]);
    let result = grouped.get(key);

    if (!result) {
      result = {
        type: channel.type,
        npcs: [],
        ...(channel.appearTimes.length ?
          { appearTimes: channel.appearTimes } :
          {})
      };

      grouped.set(key, result);
    }

    if (channel.npc && !result.npcs.includes(channel.npc)) result.npcs.push(channel.npc);
  }

  return [...grouped.values()];
}

function toRawMission(node: XmlRecord): RawMission {
  const id = attribute(node, "name");

  if (!id) throw new Error("Encountered a mission without a name attribute.");

  // Only infochannel elements inside mission/channels are relevant.
  const channels = children(node, "channels")
    .flatMap((container) => children(container, "infochannel"))
    .map(toRawChannel);

  const offerPoints = unique(
    channels.flatMap((channel) =>
      children(node, "channels")
        .flatMap((container) => children(container, "infochannel"))
        .filter((infochannel) => toRawChannel(infochannel).type === channel.type)
        .flatMap((infochannel) => children(infochannel, "point"))
        .map((point) => attribute(point, "name"))
        .filter((name): name is string => name !== undefined)
    )
  );

  const pickupPoint = singlePoint(
    children(node, "quest_item")
      .map((item) => attribute(item, "place"))
      .filter((place): place is string => place !== undefined),
    `pickup point of mission "${id}"`
  );

  const finishPoint = singlePoint(
    children(node, "point")
      .filter((point) => Object.hasOwn(point, "@_finish"))
      .map((point) => attribute(point, "name"))
      .filter((name): name is string => name !== undefined),
    `finish point of mission "${id}"`
  );

  const completedMissions = unique(
    children(node, "req")
      .flatMap((requirement) => children(requirement, "MissionCompleteRequirement"))
      .map((requirement) => attribute(requirement, "mission"))
      .filter((mission): mission is string => mission !== undefined)
  );

  const parentFor = unique(
    children(node, "dependences")
      .flatMap((dependences) => children(dependences, "parentFor"))
      .map((parent) => attribute(parent, "mission"))
      .filter((mission): mission is string => mission !== undefined)
  );

  const notes = attribute(node, "description");
  const bounded = parseBoolean(attribute(node, "bounded"), `${id}.bounded`);
  const dependent = parseBoolean(attribute(node, "depend"), `${id}.depend`) ?? false;

  const endActions = children(node, "end")
    .flatMap(actionAttributes);

  const mission: Mission = {
    offerPoints,
    ...(pickupPoint ? { pickupPoint } : {}),
    ...(finishPoint ? { finishPoint } : {}),
    ...(notes ? { notes } : {}),
    ...(bounded !== undefined ? { bounded } : {}),
    ...(completedMissions.length ? { requiresCompleted: completedMissions } : {}),
    channels: toChannels(channels)
  };

  return {
    id,
    mission,
    parentFor,
    dependent,
    channels,
    endActions
  };
}

function findParent(childId: string, parents: RawMission[]): Parent | undefined {
  const candidates = parents.filter((parent) => parent.parentFor.includes(childId));

  if (candidates.length > 1) throw new Error(`Mission "${childId}" has multiple parents: ${candidates.map(({ id }) => id).join(", ")}`);

  const [parent] = candidates;
  if (!parent) return undefined;

  const triggers = parent.channels.flatMap((channel) =>
    (["appear", "accept", "decline"] as const).flatMap((phase) => channel.phases[phase]
      .filter((action) => isAction(action, "startmission", childId))
      .map(() => ({
        trigger: phase,
        channel: channel.type,
        npc: channel.npc
      })))
  );

  if (triggers.length > 1) throw new Error(`Mission "${childId}" has multiple startmission triggers in "${parent.id}".`);

  const [trigger] = triggers;

  const deactivateOnFailure = [
    ...parent.endActions,
    ...parent.channels.flatMap((channel) => channel.phases.decline)
  ].some((action) => isAction(action, "deactivatemission", childId));

  return {
    mission: parent.id,
    ...(trigger ?
      { trigger: trigger.trigger, channel: trigger.channel, ...(trigger.npc ? { npc: trigger.npc } : {}) } :
      {}
    ),
    deactivateOnFailure
  };
}

function linkParents(missions: RawMission[]): void {
  const ids = new Set(missions.map(({ id }) => id));

  for (const parent of missions) {
    for (const childId of parent.parentFor) {
      if (!ids.has(childId)) throw new Error(`Mission "${parent.id}" references unknown child mission "${childId}".`);
    }
  }

  for (const child of missions) {
    const parent = findParent(child.id, missions);

    if (parent) {
      child.mission.parent = parent;
    } else if (child.dependent) {
      console.warn(`Warning: mission "${child.id}" has depend=true but no parentFor reference.`);
    }
  }
}

export async function extractMissions(): Promise<void> {
  const files = (await readdir(SOURCE_PATHS.missions))
    .filter((file) => file.endsWith("_missions.xml"))
    .sort();

  const missions = new Map<string, RawMission>();

  const xmlFiles = await Promise.all(files.map(async (file) => {
    const xml = await readFile(resolve(SOURCE_PATHS.missions, file), "utf8");
    return { file, xml };
  }));
  for (const { xml, file } of xmlFiles) {
    const parsed = parseXml(xml, file, parser);

    if (!isRecord(parsed.missions)) throw new Error(`Expected a <missions> root element in ${file}.`);

    for (const node of children(parsed.missions, "mission")) {
      const mission = toRawMission(node);
      if (missions.has(mission.id)) throw new Error(`Duplicate mission ID "${mission.id}" found in ${file}.`);
      missions.set(mission.id, mission);
    }
  }

  const rawMissions = [...missions.values()];
  linkParents(rawMissions);

  const result = Object.fromEntries(rawMissions.map(({ id, mission }) => [id, mission]));

  await mkdir(OUTPUT_PATHS.directory, { recursive: true });
  await writeFile(OUTPUT_PATHS.missions, `${JSON.stringify(result, null, 2)}\n`, "utf8");
  console.info(`Extracted ${missions.size} missions from ${files.length} files to ${OUTPUT_PATHS.missions}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  extractMissions().catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  });
}
