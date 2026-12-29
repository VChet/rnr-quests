import { getQuestData } from "@/helpers/quests";
import infoMissionIds from "@/services/game-data-parser/extracted/info-mission-ids.json";
import type { Quest } from "@/types/quests";
import type { MissionLogEntry, MissionType } from "@/types/save-parser";

const infoMissionIdSet = new Set(infoMissionIds);

export type MissionStatus = "completed" | "failed" | "active" | "recorded";
export interface SavedMission {
  id: string
  title: string
  type: MissionType
  status: MissionStatus
  events: string[]
  flags?: Quest["flags"]
}

export function getMissionType(id: SavedMission["id"]): MissionType {
  if (/^(?:m\d+|sc\d+)$/i.test(id)) return "story";
  if (infoMissionIdSet.has(id)) return "info";
  if (id.includes("=")) return "side";
  return "unknown";
}

const FAILURE_EVENT = /declined|expired/i;
const STATUS_PRIORITY: Record<MissionStatus, number> = { active: 0, recorded: 1, failed: 2, completed: 3 };

interface SavedMissionsPayload {
  activeMissionPool: string[]
  missionLog: Pick<MissionLogEntry, "id" | "type" | "events" | "completed">[]
}
export function getMissionsFromSave({ activeMissionPool, missionLog }: SavedMissionsPayload): SavedMission[] {
  const missions = new Map<string, SavedMission>();

  function addMission(id: string, status: MissionStatus, events: string[] = []): void {
    const questData = getQuestData(id);
    const current = missions.get(id);
    const priorityStatus = current && (STATUS_PRIORITY[current.status] > STATUS_PRIORITY[status]) ? current.status : status;
    const mergedEvents = current ?
      [...new Set([...current.events, ...events])] :
      [...new Set(events)];
    missions.set(id, {
      id,
      title: questData?.title ?? id,
      flags: questData?.flags,
      type: getMissionType(id),
      status: priorityStatus,
      events: mergedEvents
    });
  }

  for (const id of activeMissionPool) addMission(id, "active");
  for (const entry of missionLog) {
    const isFailed = entry.events.some((event) => FAILURE_EVENT.test(event));
    const status = entry.completed ? "completed" : isFailed ? "failed" : "recorded";
    addMission(entry.id, status, entry.events);
  }

  return [...missions.values()];
}
