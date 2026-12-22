import { describe, expect, it } from "vitest";
import quests from "@/data/quests";
import { getBlockerGroups, getGroupData, getQuestData } from "@/helpers/quests";

describe("quest data", () => {
  it("uses unique quest IDs", () => {
    const duplicates = quests.filter(({ id }) => quests.filter((quest) => quest.id === id).length > 1);
    expect(duplicates.map(({ id, title }) => ({ id, title })), "Duplicate IDs found").toEqual([]);
  });

  it("checks quest titles and givers have consistent spacing", () => {
    for (const { id, title, giver } of quests) {
      for (const [field, value] of [["title", title], ["giver", giver]] as const) {
        expect(value, `Quest "${id}" has leading or trailing whitespace in ${field}`).toBe(value.trim());
      }
    }
  });

  it("checks quest notes have consistent punctuation and spacing", () => {
    for (const { id, notes } of quests) {
      if (!notes) continue;
      expect(notes, `Quest "${id}" has leading or trailing whitespace in notes`).toBe(notes.trim());
      expect(notes, `Quest "${id}" notes do not end with a period`).toMatch(/\.$/);
    }
  });

  it("checks whether every quest group exists", () => {
    for (const { id, groupId } of quests) {
      if (!groupId) continue;
      expect(getGroupData(groupId), `Quest "${id}" references missing group "${groupId}"`).toBeTruthy();
    }
  });

  it("checks whether every quest has acquisition and finish locations", () => {
    for (const { id, locations } of quests) {
      expect(locations.acquisition.length, `Quest "${id}" has no acquisition location`).toBeGreaterThan(0);
      expect(locations.finish.length, `Quest "${id}" has no finish location`).toBeGreaterThan(0);
    }
  });

  it("checks whether every quest has unique acquisition map points", () => {
    for (const { id, locations } of quests) {
      const mapPoints = locations.acquisition.flatMap(({ mapPoint }) => mapPoint ? [`${mapPoint.x},${mapPoint.y}`] : []);
      expect(new Set(mapPoints).size, `Quest "${id}" contains duplicate acquisition map points`).toBe(mapPoints.length);
    }
  });

  it("checks whether every quest reference exists", () => {
    for (const quest of quests) {
      const { id, blockers = [] } = quest;
      const blockerIds = getBlockerGroups(blockers).flat();

      expect(new Set(blockerIds).size, `Quest "${id}" contains duplicate blockers`).toBe(blockerIds.length);

      for (const group of getBlockerGroups(blockers)) {
        expect(group.length, `Quest "${id}" contains an empty blocker group`).toBeGreaterThan(0);
      }

      for (const blockerId of blockerIds) {
        expect(getQuestData(blockerId), `Quest "${id}" references missing blocker "${blockerId}"`).toBeTruthy();
        expect(blockerId, `Quest "${id}" references itself as a blocker`).not.toBe(id);
      }
    }
  });

  it("checks whether every parentFor quest lists its parent as a blocker", () => {
    for (const { id, parentFor } of quests) {
      if (!parentFor) continue;

      const child = getQuestData(parentFor);
      expect(child, `Quest "${id}" references missing parentFor quest "${parentFor}"`).toBeTruthy();
      if (!child) continue;

      expect(getBlockerGroups(child.blockers).flat(), `Quest "${parentFor}" must list "${id}" as a blocker`).toContain(id);
    }
  });

  it("checks whether every quest is reachable", () => {
    const reachable = new Set<string>();

    while (true) {
      const newlyReachable = quests.filter((quest) => {
        if (reachable.has(quest.id)) return false;
        return getBlockerGroups(quest.blockers).every((group) => group.some((id) => reachable.has(id)));
      });
      if (!newlyReachable.length) break;

      for (const quest of newlyReachable) reachable.add(quest.id);
    }

    const unreachable = quests.filter(({ id }) => !reachable.has(id)).map(({ id }) => id);
    expect(unreachable, "Some quests are unreachable due to unresolved dependencies").toEqual([]);
  });

  // Skip by default to keep tests fast and independent of network
  it.skip("checks whether every walkthrough video is available on YouTube", async () => {
    const videos = new Map<string, string>();

    for (const { id, walkthrough } of quests) {
      if (!walkthrough) continue;
      const videoId = new URL(walkthrough).searchParams.get("v");
      if (!videoId) throw new Error(`Quest "${id}" has an invalid walkthrough URL`);
      videos.set(videoId, id);
    }

    await Promise.all(
      [...videos].map(async ([videoId, questId]) => {
        const url = new URL("https://www.youtube.com/oembed");
        url.searchParams.set("url", `https://www.youtube.com/watch?v=${videoId}`);
        url.searchParams.set("format", "json");

        const response = await fetch(url, { method: "HEAD" });
        expect(response.status, `Quest "${questId}" walkthrough returned HTTP ${response.status}`).toBe(200);
      })
    );
  }, 30_000);
});
