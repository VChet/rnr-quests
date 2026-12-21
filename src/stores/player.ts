import { computed } from "vue";
import { createGlobalState, useLocalStorage } from "@vueuse/core";
import { MIGRATIONS } from "@/helpers/migration";
import { getBlockerGroups } from "@/helpers/quests";
import type { Quest } from "@/types";

export interface PlayerStore {
  version: number
  completedQuests: Quest["id"][]
}

export const DEFAULT_STORE: PlayerStore = {
  version: 2,
  completedQuests: []
};

export function normalizePlayerStore(value: unknown): PlayerStore {
  const raw = value && typeof value === "object" ? value as Partial<PlayerStore> : {};

  const version = Number.isInteger(raw.version) && raw.version! >= 1 ? raw.version! : 1;
  const completedQuests = Array.isArray(raw.completedQuests) ?
    [...new Set(raw.completedQuests.filter((item) => typeof item === "string"))] :
    [];

  let store: PlayerStore = { version, completedQuests };
  if (store.version > DEFAULT_STORE.version) throw new Error(`Unsupported store version: ${store.version}`);

  while (store.version < DEFAULT_STORE.version) {
    const migrate = MIGRATIONS[store.version];
    if (!migrate) throw new Error(`Missing migration for version: ${store.version}`);
    const nextStore = migrate(store);
    if (nextStore.version !== store.version + 1) throw new Error(`Invalid migration from version ${store.version}`);
    store = nextStore;
  }

  return store;
}

export const usePlayerStore = createGlobalState(() => {
  const player = useLocalStorage<PlayerStore>("player", DEFAULT_STORE);
  player.value = normalizePlayerStore(player.value);

  // Sync
  function getSnapshot(): PlayerStore {
    return player.value;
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
    return getBlockerGroups(quest.blockers).some((group) => !group.some(isQuestCompleted));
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
