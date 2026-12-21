import { describe, expect, it } from "vitest";
import { createSyncConflict, mergeGuestData } from "@/helpers/sync";
import { DEFAULT_STORE, normalizePlayerStore, type PlayerStore } from "@/stores/player";

function createStore(overrides: Partial<PlayerStore> = {}): PlayerStore {
  return {
    ...DEFAULT_STORE,
    completedQuests: [],
    ...overrides
  };
}

describe("mergeGuestData", () => {
  it("merges completed quests from local and cloud data", () => {
    const local = createStore({ completedQuests: ["quest-1", "quest-2"] });
    const remote = createStore({ completedQuests: ["quest-2", "quest-3"] });
    const result = mergeGuestData(local, remote);
    expect(result.completedQuests).toEqual(["quest-2", "quest-3", "quest-1"]);
  });

  it("deduplicates quest IDs", () => {
    const local = createStore({ completedQuests: ["quest-1", "quest-1"] });
    const remote = createStore({ completedQuests: ["quest-1", "quest-2", "quest-2"] });
    const result = mergeGuestData(local, remote);
    expect(result.completedQuests).toEqual(["quest-1", "quest-2"]);
  });

  it("does not mutate the input stores", () => {
    const local = createStore({ completedQuests: ["quest-1"] });
    const remote = createStore({ completedQuests: ["quest-2"] });

    const localBefore = structuredClone(local);
    const remoteBefore = structuredClone(remote);

    mergeGuestData(local, remote);

    expect(local).toEqual(localBefore);
    expect(remote).toEqual(remoteBefore);
  });
});

describe("createSyncConflict", () => {
  it("calculates quest differences between local and cloud data", () => {
    const cloud = createStore({ completedQuests: ["quest-1", "quest-2"] });
    const local = createStore({ completedQuests: ["quest-2", "quest-3"] });
    const result = createSyncConflict(cloud, local);
    expect(result).toEqual({
      cloudCompletedQuests: 2,
      localCompletedQuests: 2,
      questDiff: {
        onlyCloud: ["quest-1"],
        onlyLocal: ["quest-3"]
      }
    });
  });

  it("returns empty differences when both sides have the same quests", () => {
    const cloud = createStore({ completedQuests: ["quest-1", "quest-2"] });
    const local = createStore({ completedQuests: ["quest-2", "quest-1"] });
    const result = createSyncConflict(cloud, local);
    expect(result.questDiff).toEqual({
      onlyCloud: [],
      onlyLocal: []
    });
  });

  it("handles empty stores", () => {
    const result = createSyncConflict(createStore(), createStore());
    expect(result).toEqual({
      cloudCompletedQuests: 0,
      localCompletedQuests: 0,
      questDiff: {
        onlyCloud: [],
        onlyLocal: []
      }
    });
  });

  it("does not count duplicate quest IDs more than once", () => {
    const cloud = createStore({ completedQuests: ["quest-1", "quest-1"] });
    const local = createStore({ completedQuests: ["quest-2", "quest-2"] });
    const result = createSyncConflict(cloud, local);

    expect(result.cloudCompletedQuests).toBe(1);
    expect(result.localCompletedQuests).toBe(1);
    expect(result.questDiff.onlyCloud).toEqual(["quest-1"]);
    expect(result.questDiff.onlyLocal).toEqual(["quest-2"]);
  });
});

describe("normalizePlayerStore", () => {
  it("returns default values for null", () => {
    expect(normalizePlayerStore(null)).toEqual(DEFAULT_STORE);
  });

  it("returns default values for undefined", () => {
    expect(normalizePlayerStore(undefined)).toEqual(DEFAULT_STORE);
  });

  it("returns default values for non-object input", () => {
    expect(normalizePlayerStore("invalid")).toEqual(DEFAULT_STORE);
    expect(normalizePlayerStore(123)).toEqual(DEFAULT_STORE);
  });

  it("removes invalid and duplicate quest IDs", () => {
    const result = normalizePlayerStore({ completedQuests: ["quest-1", 123, null, "quest-1", "quest-2"] });
    expect(result.completedQuests).toEqual(["quest-1", "quest-2"]);
  });

  it("keeps only the syncable fields from legacy data", () => {
    const result = normalizePlayerStore({
      version: DEFAULT_STORE.version,
      completedQuests: ["quest-1"],
      openedGroups: ["group-1"],
      settings: { showBgPlus: true, showMonsterCup: true, showBlocked: false, showCompleted: false }
    });

    expect(result).toEqual({ version: DEFAULT_STORE.version, completedQuests: ["quest-1"] });
  });

  it("migrates completed quest IDs from version 1", () => {
    const result = normalizePlayerStore({
      version: 1,
      completedQuests: ["konfiskovanniy-gruz", "BRM=ForfeitCargo", "quest-unknown"]
    });

    expect(result).toEqual({ version: DEFAULT_STORE.version, completedQuests: ["BRM=ForfeitCargo", "quest-unknown"] });
  });

  it("treats stores without a version as version 1 and migrates them", () => {
    const result = normalizePlayerStore({ completedQuests: ["konfiskovanniy-gruz"] });
    expect(result).toEqual({ version: DEFAULT_STORE.version, completedQuests: ["BRM=ForfeitCargo"] });
  });

  it("does not remigrate stores already at the current version", () => {
    const result = normalizePlayerStore({ version: DEFAULT_STORE.version, completedQuests: ["konfiskovanniy-gruz"] });
    expect(result.completedQuests).toEqual(["konfiskovanniy-gruz"]);
  });

  it("rejects stores from a newer version", () => {
    expect(() => normalizePlayerStore({ version: DEFAULT_STORE.version + 1 }))
      .toThrow(`Unsupported store version: ${DEFAULT_STORE.version + 1}`);
  });
});
