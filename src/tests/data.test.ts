import { describe, expect, it } from "vitest";
import { DIMENSIONS } from "@/composables/useMapViewport";
import questGroups from "@/data/quest-groups";
import quests from "@/data/quests";
import { getBlockerGroups, getGroupData, getQuestData } from "@/helpers/quests";

describe("quest groups", () => {
  it("have unique IDs", () => {
    const groupIds = questGroups.map(({ id }) => id);
    expect(new Set(groupIds).size, "Duplicate quest group IDs found").toBe(groupIds.length);
  });

  it("have non-empty titles", () => {
    for (const { id, title } of questGroups) {
      expect(title.trim(), `Quest group "${id}" has an empty title`).not.toBe("");
    }
  });

  it("have no extra whitespace in titles", () => {
    for (const { id, title } of questGroups) {
      expect(title, `Quest group "${id}" has extra whitespace in its title`).toBe(title.trim());
    }
  });

  it("do not end titles with a period", () => {
    for (const { id, title } of questGroups) {
      expect(title, `Quest group "${id}" title ends with a period`).not.toMatch(/\.$/);
    }
  });
});

describe("quests", () => {
  describe("metadata", () => {
    it("have unique IDs", () => {
      const seen = new Set<string>();
      const duplicates = new Set<string>();

      for (const { id } of quests) seen.has(id) ? duplicates.add(id) : seen.add(id);

      const duplicateQuests = quests
        .filter(({ id }) => duplicates.has(id))
        .map(({ id, title }) => ({ id, title }));
      expect(duplicateQuests, "Duplicate IDs found").toEqual([]);
    });

    it("have consistent spacing in titles and givers", () => {
      for (const { id, title, giver } of quests) {
        for (const [field, value] of [["title", title], ["giver", giver]] as const) {
          expect(value, `Quest "${id}" has extra whitespace in ${field}`).toBe(value.trim());
        }
      }
    });

    it("have non-empty titles and givers", () => {
      for (const { id, title, giver } of quests) {
        expect(title.trim(), `Quest "${id}" has an empty title`).not.toBe("");
        expect(giver.trim(), `Quest "${id}" has an empty giver`).not.toBe("");
      }
    });

    it("has consistent punctuation and spacing in notes", () => {
      for (const { id, notes } of quests) {
        if (!notes) continue;
        expect(notes, `Quest "${id}" has extra whitespace in notes`).toBe(notes.trim());
        expect(notes, `Quest "${id}" notes do not end with a period`).toMatch(/\.$/);
      }
    });

    it("reference existing quest groups", () => {
      for (const { id, groupId } of quests) {
        if (!groupId) continue;
        expect(getGroupData(groupId), `Quest "${id}" references missing group "${groupId}"`).toBeTruthy();
      }
    });
  });

  describe("locations", () => {
    it("has location IDs for side-quests", () => {
      for (const { id: questId, groupId, locations } of quests) {
        if (groupId === "main-story") continue;

        for (const [type, questLocations] of Object.entries(locations)) {
          for (const { id } of questLocations) {
            expect(id, `Quest "${questId}" ${type} location is missing ID`).toBeDefined();
          }
        }
      }
    });

    it("has offer and finish locations", () => {
      for (const { id, locations } of quests) {
        expect(locations.offer.length, `Quest "${id}" has no offer location`).toBeGreaterThan(0);
        expect(locations.finish.length, `Quest "${id}" has no finish location`).toBeGreaterThan(0);
      }
    });

    it("keep all location coordinates within map boundaries", () => {
      for (const { id, locations } of quests) {
        for (const [type, questLocations] of [
          ["offer", locations.offer],
          ["pickup", locations.pickup],
          ["finish", locations.finish]
        ] as const) {
          for (const { description, mapPoint: { x, y } } of questLocations) {
            const location = `Quest "${id}" ${type} location "${description}"`;
            expect(x, `${location} is outside the map horizontally`).toBeGreaterThanOrEqual(0);
            expect(x, `${location} is outside the map horizontally`).toBeLessThanOrEqual(DIMENSIONS.width);
            expect(y, `${location} is outside the map vertically`).toBeGreaterThanOrEqual(0);
            expect(y, `${location} is outside the map vertically`).toBeLessThanOrEqual(DIMENSIONS.height);
          }
        }
      }
    });

    it("have distinct pickup and offer locations", () => {
      for (const { id, locations } of quests) {
        const [pickup] = locations.pickup;
        if (!pickup || locations.offer.length > 1) continue;

        const offerPoint = locations.offer[0].mapPoint;
        expect(offerPoint, `Quest "${id}" has the same pickup and offer location`).not.equals(pickup.mapPoint);
      }
    });

    it("has unique offer mission point IDs", () => {
      for (const { id: questId, locations } of quests) {
        const offerPoints = locations.offer.map((id) => (id === undefined ? [] : [id]));
        const uniqueOfferPoints = new Set(offerPoints).size;
        expect(uniqueOfferPoints, `Quest "${questId}" contains duplicate offer mission points`).toBe(offerPoints.length);
      }
    });
  });

  describe("dependencies", () => {
    it("has no duplicate blockers", () => {
      for (const quest of quests) {
        const { id, blockers = [] } = quest;
        const blockerIds = getBlockerGroups(blockers).flat();
        expect(new Set(blockerIds).size, `Quest "${id}" contains duplicate blockers`).toBe(blockerIds.length);
      }
    });

    it("has no empty blocker groups", () => {
      for (const { id, blockers = [] } of quests) {
        for (const group of getBlockerGroups(blockers)) {
          expect(group.length, `Quest "${id}" contains an empty blocker group`).toBeGreaterThan(0);
        }
      }
    });

    it("references existing blocker quests", () => {
      for (const { id, blockers = [] } of quests) {
        for (const blockerId of getBlockerGroups(blockers).flat()) {
          expect(getQuestData(blockerId), `Quest "${id}" references missing blocker "${blockerId}"`).toBeTruthy();
        }
      }
    });

    it("does not reference itself as a blocker", () => {
      for (const { id, blockers = [] } of quests) {
        for (const blockerId of getBlockerGroups(blockers).flat()) {
          expect(blockerId, `Quest "${id}" references itself as a blocker`).not.toBe(id);
        }
      }
    });

    it("have parent quests listed as blockers", () => {
      for (const { id, parentFor } of quests) {
        if (!parentFor) continue;

        const child = getQuestData(parentFor);
        expect(child, `Quest "${id}" references missing parentFor quest "${parentFor}"`).toBeTruthy();
        if (!child) continue;

        expect(getBlockerGroups(child.blockers).flat(), `Quest "${parentFor}" must list "${id}" as a blocker`).toContain(id);
      }
    });

    it("have no unreachable quests", () => {
      const blockerGroups = new Map(quests.map(({ id, blockers = [] }) => [id, getBlockerGroups(blockers)]));
      const reachable = new Set<string>();
      let changed = true;

      while (changed) {
        changed = false;

        for (const { id } of quests) {
          if (reachable.has(id)) continue;
          const groups = blockerGroups.get(id)!;
          const isReachable = groups.every((group) => group.some((blockerId) => reachable.has(blockerId)));
          if (!isReachable) continue;

          reachable.add(id);
          changed = true;
        }
      }

      const unreachable = quests.filter(({ id }) => !reachable.has(id)).map(({ id }) => id);
      expect(unreachable, "Some quests are unreachable due to unresolved dependencies").toEqual([]);
    });
  });

  describe("walkthrough", () => {
    // Skip by default to keep tests fast and independent of network
    it.skip("have walkthrough videos available on YouTube", async () => {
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
});
