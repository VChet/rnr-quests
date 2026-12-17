import { computed } from "vue";
import { createGlobalState, useLocalStorage } from "@vueuse/core";

interface SettingsStore {
  openedGroups: string[]
  settings: {
    showBgPlus: boolean
    showBlocked: boolean
    showCompleted: boolean
  }
}

const DEFAULT_STORE: SettingsStore = {
  openedGroups: [],
  settings: {
    showBgPlus: false,
    showBlocked: true,
    showCompleted: true
  }
};

export const useSettings = createGlobalState(() => {
  const preferences = useLocalStorage<SettingsStore>("settings", DEFAULT_STORE, { mergeDefaults: true });

  const openedGroups = computed({
    get: () => preferences.value.openedGroups,
    set: (value) => { preferences.value.openedGroups = value; }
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

  return { settings, isGroupOpen, setGroupState };
});
