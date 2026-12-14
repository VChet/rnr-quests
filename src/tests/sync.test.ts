import { describe, expect, it } from "vitest";
import { createSyncConflict, mergeGuestData } from "@/helpers/sync";
import { DEFAULT_STORE, normalizePlayerStore, type PlayerStore } from "@/stores/player";

function createStore(overrides: Partial<PlayerStore> = {}): PlayerStore {
  return {
    ...DEFAULT_STORE,
    completedQuests: [],
    openedGroups: [],
    ...overrides,
    settings: {
      ...DEFAULT_STORE.settings,
      ...overrides.settings
    }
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

  it("merges opened groups without duplicates", () => {
    const local = createStore({ openedGroups: ["group-1", "group-2"] });
    const remote = createStore({ openedGroups: ["group-2", "group-3"] });
    const result = mergeGuestData(local, remote);
    expect(result.openedGroups).toEqual(["group-2", "group-3", "group-1"]);
  });

  it("prefers local settings when they differ from defaults", () => {
    const local = createStore({ settings: { ...DEFAULT_STORE.settings, showBgPlus: true } });
    const remote = createStore({ settings: { ...DEFAULT_STORE.settings, showBlocked: false } });
    const result = mergeGuestData(local, remote);
    expect(result.settings).toEqual(local.settings);
  });

  it("prefers cloud settings when local settings are default", () => {
    const local = createStore();
    const remote = createStore({ settings: { ...DEFAULT_STORE.settings, showBlocked: false } });
    const result = mergeGuestData(local, remote);
    expect(result.settings).toEqual(remote.settings);
  });

  it("does not mutate the input stores", () => {
    const local = createStore({ completedQuests: ["quest-1"], openedGroups: ["group-1"] });
    const remote = createStore({ completedQuests: ["quest-2"], openedGroups: ["group-2"] });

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

  it("removes invalid and duplicate group IDs", () => {
    const result = normalizePlayerStore({ openedGroups: ["group-1", false, "group-1", "group-2"] });
    expect(result.openedGroups).toEqual(["group-1", "group-2"]);
  });

  it("uses defaults for missing settings", () => {
    const result = normalizePlayerStore({ completedQuests: [] });
    expect(result.settings).toEqual(DEFAULT_STORE.settings);
  });

  it("uses defaults for settings with invalid types", () => {
    const result = normalizePlayerStore({ settings: { showBgPlus: "true", showBlocked: null, showCompleted: 1 } });
    expect(result.settings).toEqual(DEFAULT_STORE.settings);
  });

  it("preserves valid settings and replaces invalid ones with defaults", () => {
    const result = normalizePlayerStore({ settings: { showBgPlus: true, showBlocked: "false", showCompleted: false } });

    expect(result.settings).toEqual({
      showBgPlus: true,
      showBlocked: DEFAULT_STORE.settings.showBlocked,
      showCompleted: false
    });
  });

  it("always sets the current store version", () => {
    const result = normalizePlayerStore({ version: 999 });
    expect(result.version).toBe(1);
  });
});
