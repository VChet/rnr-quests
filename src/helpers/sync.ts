import { normalizePlayerStore, type PlayerStore } from "@/stores/player";

export interface SyncConflict {
  cloudCompletedQuests: number
  localCompletedQuests: number
  questDiff: {
    onlyCloud: PlayerStore["completedQuests"]
    onlyLocal: PlayerStore["completedQuests"]
  }
}

/** Merge guest progress into the authenticated user's cloud data. */
export function mergeGuestData(local: PlayerStore, remote: PlayerStore): PlayerStore {
  return normalizePlayerStore({
    ...remote,
    completedQuests: [...new Set([...remote.completedQuests, ...local.completedQuests])]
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
