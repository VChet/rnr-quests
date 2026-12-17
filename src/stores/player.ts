import { computed } from "vue";
import { createGlobalState, useLocalStorage } from "@vueuse/core";
import type { Quest } from "@/types";

export interface PlayerStore {
  version: number
  completedQuests: Quest["id"][]
}

export const DEFAULT_STORE: PlayerStore = {
  version: 1,
  completedQuests: []
};

export function normalizePlayerStore(value: unknown): PlayerStore {
  const raw = value && typeof value === "object" ? value as Partial<PlayerStore> : {};

  function stringify(payload: unknown): string[] {
    return Array.isArray(payload) ?
      [...new Set(payload.filter((item) => typeof item === "string"))] :
      [];
  }

  return {
    version: DEFAULT_STORE.version,
    completedQuests: stringify(raw.completedQuests)
  };
}

export const usePlayerStore = createGlobalState(() => {
  const player = useLocalStorage<PlayerStore>("player", DEFAULT_STORE, { mergeDefaults: true });

  // Sync
  function getSnapshot(): PlayerStore {
    return normalizePlayerStore(player.value);
  }
  function replaceStore(value: unknown): void {
    player.value = normalizePlayerStore(value);
  }

  // Data handling
  const completedQuests = computed({
    get: () => new Set(player.value.completedQuests),
    set: (value) => { player.value.completedQuests = [...value]; }
  });

  function isQuestCompleted(questId: Quest["id"]): boolean {
    return completedQuests.value.has(questId);
  }
  function isQuestBlocked(quest: Quest): boolean {
    return quest.blockers?.some((id) => !isQuestCompleted(id)) ?? false;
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
    // Sync
    getSnapshot,
    replaceStore,
    // Data
    data: player,
    completedQuests,
    isQuestCompleted,
    isQuestBlocked,
    toggleGroupState
  };
});
