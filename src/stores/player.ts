import { computed } from "vue";
import { createGlobalState, useLocalStorage } from "@vueuse/core";
import { getGroupQuests } from "@/helpers/quests";
import type { Quest, QuestGroup } from "@/types";

export interface PlayerStore {
  version: number
  completedQuests: Quest["id"][]
  openedGroups: string[]
  settings: {
    showBgPlus: boolean
    showBlocked: boolean
    showCompleted: boolean
  }
}

const DEFAULT_STORE: PlayerStore = {
  version: 1,
  completedQuests: [],
  openedGroups: [],
  settings: {
    showBgPlus: false,
    showBlocked: true,
    showCompleted: true
  }
};

export const usePlayerStore = createGlobalState(() => {
  const player = useLocalStorage<PlayerStore>("player", DEFAULT_STORE, { mergeDefaults: true });

  const completedQuests = computed({
    get: () => new Set(player.value.completedQuests),
    set: (value) => { player.value.completedQuests = [...value]; }
  });
  const openedGroups = computed({
    get: () => player.value.openedGroups,
    set: (value) => { player.value.openedGroups = value; }
  });
  const settings = computed({
    get: () => player.value.settings,
    set: (value) => { player.value.settings = value; }
  });

  function isQuestCompleted(questId: Quest["id"]): boolean {
    return completedQuests.value.has(questId);
  }
  function isQuestBlocked(quest: Quest): boolean {
    return quest.blockers?.some((id) => !isQuestCompleted(id)) ?? false;
  }
  function getCompletedQuestsInGroup(groupId: QuestGroup["id"]): number {
    return getGroupQuests(groupId).reduce<number>((acc, { id }) => {
      if (isQuestCompleted(id)) acc += 1;
      return acc;
    }, 0);
  }

  function toggleGroupState(quests: Quest[]): void {
    const questIds = quests.map(({ id }) => id);
    const hasCompleted = questIds.some(isQuestCompleted);

    if (hasCompleted) {
      player.value.completedQuests = player.value.completedQuests.filter((id) => !questIds.includes(id));
    } else {
      player.value.completedQuests.push(...questIds);
    }
  }

  function isGroupOpen(id: string): boolean {
    return openedGroups.value.includes(id);
  }
  function setGroupState(id: string, isOpen: boolean): void {
    const isCurrentGroupOpen = isGroupOpen(id);
    if (isCurrentGroupOpen === isOpen) return;

    player.value.openedGroups = isOpen ?
      [...player.value.openedGroups, id] :
      player.value.openedGroups.filter((openId) => openId !== id);
  }

  return {
    completedQuests,
    isQuestCompleted,
    isQuestBlocked,
    getCompletedQuestsInGroup,
    toggleGroupState,
    isGroupOpen,
    setGroupState,
    settings
  };
});
