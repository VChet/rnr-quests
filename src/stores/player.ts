import { computed } from "vue";
import { createGlobalState, useLocalStorage } from "@vueuse/core";
import { getGroupQuests } from "@/helpers/quests";
import type { Quest, QuestGroup } from "@/types";

export interface PlayerStore {
  version: number
  completedQuests: Quest["id"][]
  settings: {
    showBgPlus: boolean
    showBlocked: boolean
    showCompleted: boolean
  }
}

const DEFAULT_STORE: PlayerStore = {
  version: 1,
  completedQuests: [],
  settings: {
    showBgPlus: false,
    showBlocked: false,
    showCompleted: true
  }
};

export const usePlayerStore = createGlobalState(() => {
  const player = useLocalStorage<PlayerStore>("player", DEFAULT_STORE, { mergeDefaults: true });

  const completedQuests = computed({
    get: () => new Set(player.value.completedQuests),
    set: (value) => { [...player.value.completedQuests] = value; }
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

  return {
    completedQuests,
    isQuestCompleted,
    isQuestBlocked,
    getCompletedQuestsInGroup,
    toggleGroupState,
    settings
  };
});
