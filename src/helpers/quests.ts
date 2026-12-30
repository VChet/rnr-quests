import groupData, { SIDE_QUESTS_ID } from "@/data/quest-groups";
import quests from "@/data/quests";
import { toArray } from "./format";
import type { Quest, QuestBlocker, QuestGroup } from "@/types/quests";

export const questMap = new Map(quests.map((quest) => [quest.id, quest]));
export const questKeys = new Set(questMap.keys());
const groupMap = new Map(groupData.map((group) => [group.id, group]));
const groupQuestsMap = Map.groupBy(quests, (quest) => quest.groupId ?? SIDE_QUESTS_ID);

const childrenMap = new Map<string, Quest[]>();
for (const quest of quests) {
  for (const group of getBlockerGroups(quest.blockers)) {
    for (const blockerId of group) {
      const children = childrenMap.get(blockerId) ?? [];
      children.push(quest);
      childrenMap.set(blockerId, children);
    }
  }
}

export function getBlockerGroups(blockers: QuestBlocker[] = []): Quest["id"][][] {
  return blockers.map((blocker) => toArray(blocker));
}

export function getQuestData(questId: Quest["id"]): Quest | null {
  return questMap.get(questId) ?? null;
}

export function hasQuestChildren(questId: Quest["id"]): boolean {
  return childrenMap.has(questId);
}

export function getQuestChildren(questId: Quest["id"]): Quest[] {
  return childrenMap.get(questId) ?? [];
}

export function getGroupData(groupId: QuestGroup["id"]): QuestGroup | null {
  return groupMap.get(groupId) ?? null;
}

export function getGroupQuests(groupId: QuestGroup["id"]): Quest[] {
  return groupQuestsMap.get(groupId) ?? [];
}
