import { computed } from "vue";
import { createGlobalState, useLocalStorage } from "@vueuse/core";
import { DEFAULT_VIEWPORT } from "@/constants/map";
import questGroups from "@/data/quest-groups";
import type { Viewport } from "@/types/map";

const questGroupIds = new Set(questGroups.map(({ id }) => id));

interface SettingsStore {
  openedGroups: string[]
  mapViewport: Viewport
  settings: {
    showBgPlus: boolean
    showMonsterCup: boolean
    showBlocked: boolean
    showCompleted: boolean
  }
}

const DEFAULT_STORE: SettingsStore = {
  openedGroups: [],
  mapViewport: { ...DEFAULT_VIEWPORT },
  settings: {
    showBgPlus: false,
    showMonsterCup: false,
    showBlocked: true,
    showCompleted: true
  }
};

export const useSettings = createGlobalState(() => {
  const preferences = useLocalStorage<SettingsStore>("settings", DEFAULT_STORE, { mergeDefaults: true });

  const openedGroups = computed({
    get: () => preferences.value.openedGroups,
    set: (value) => { preferences.value.openedGroups = value.filter((id) => questGroupIds.has(id)); }
  });
  const viewport = computed({
    get: () => preferences.value.mapViewport,
    set: (value) => { preferences.value.mapViewport = value; }
  });
  const settings = computed({
    get: () => preferences.value.settings,
    set: (value) => { preferences.value.settings = value; }
  });

  function isGroupOpen(id: string): boolean {
    return openedGroups.value.includes(id);
  }
  function setGroupState(id: string, isOpen: boolean): void {
    const isCurrentGroupOpen = isGroupOpen(id);
    if (isCurrentGroupOpen === isOpen) return;

    openedGroups.value = isOpen ?
      [...openedGroups.value, id] :
      openedGroups.value.filter((openId) => openId !== id);
  }

  return { settings, viewport, isGroupOpen, setGroupState };
});
