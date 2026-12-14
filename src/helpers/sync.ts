import { DEFAULT_STORE, normalizePlayerStore, type PlayerStore } from "@/stores/player";

export interface SyncConflict {
  cloudCompletedQuests: number
  localCompletedQuests: number
  questDiff: {
    onlyCloud: PlayerStore["completedQuests"]
    onlyLocal: PlayerStore["completedQuests"]
  }
}

/**
 * Merge guest progress into the authenticated user's cloud data.
 * Local settings take precedence only when they differ from defaults.
 */
export function mergeGuestData(local: PlayerStore, remote: PlayerStore): PlayerStore {
  const localSettingsChanged = JSON.stringify(local.settings) !== JSON.stringify(DEFAULT_STORE.settings);

  return normalizePlayerStore({
    ...remote,
    completedQuests: [...new Set([...remote.completedQuests, ...local.completedQuests])],
    openedGroups: [...new Set([...remote.openedGroups, ...local.openedGroups])],
    settings: localSettingsChanged ? local.settings : remote.settings
  });
}

/** Build the data passed to the conflict UI */
export function createSyncConflict(cloud: PlayerStore, local: PlayerStore): SyncConflict {
  const cloudQuestSet = new Set(cloud.completedQuests);
  const localQuestSet = new Set(local.completedQuests);

  return {
    cloudCompletedQuests: cloudQuestSet.size,
    localCompletedQuests: localQuestSet.size,
    questDiff: {
      onlyCloud: [...cloudQuestSet].filter((id) => !localQuestSet.has(id)),
      onlyLocal: [...localQuestSet].filter((id) => !cloudQuestSet.has(id))
    }
  };
}
