import { computed } from "vue";
import { createGlobalState, useLocalStorage } from "@vueuse/core";
import type { Quest } from "@/types";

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

export const DEFAULT_STORE: PlayerStore = {
  version: 1,
  completedQuests: [],
  openedGroups: [],
  settings: {
    showBgPlus: false,
    showBlocked: true,
    showCompleted: true
  }
};

export function normalizePlayerStore(value: unknown): PlayerStore {
  const raw = value && typeof value === "object" ? value as Partial<PlayerStore> : {};

  function stringify(payload: unknown): string[] {
    return Array.isArray(payload) ?
      [...new Set(payload.filter((item): item is string => typeof item === "string"))] :
      [];
  }

  const { settings: { showBgPlus, showBlocked, showCompleted } } = DEFAULT_STORE;

  return {
    version: 1,
    completedQuests: stringify(raw.completedQuests),
    openedGroups: stringify(raw.openedGroups),
    settings: {
      showBgPlus: typeof raw.settings?.showBgPlus === "boolean" ? raw.settings.showBgPlus : showBgPlus,
      showBlocked: typeof raw.settings?.showBlocked === "boolean" ? raw.settings.showBlocked : showBlocked,
      showCompleted: typeof raw.settings?.showCompleted === "boolean" ? raw.settings.showCompleted : showCompleted
    }
  };
}

export const usePlayerStore = createGlobalState(() => {
  const player = useLocalStorage<PlayerStore>("player", DEFAULT_STORE, { mergeDefaults: true });

  // Sync
  function getSnapshot(): PlayerStore {
    return JSON.parse(JSON.stringify(player.value)) as PlayerStore;
  }
  function replaceStore(value: unknown): void {
    player.value = normalizePlayerStore(value);
  }

  // Data handling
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
    // Sync
    getSnapshot,
    replaceStore,
    // Data
    data: player,
    settings,
    completedQuests,
    isQuestCompleted,
    isQuestBlocked,
    toggleGroupState,
    isGroupOpen,
    setGroupState
  };
});
