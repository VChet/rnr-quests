import { describe, expect, it } from "vitest";
import quests from "@/data/quests";
import { getGroupData, getQuestData } from "@/helpers/quests";

describe("quest data", () => {
  it("uses unique quest IDs", () => {
    const duplicates = quests.filter(({ id }) => quests.filter((quest) => quest.id === id).length > 1);
    expect(duplicates.map(({ id, title }) => ({ id, title })), "Duplicate IDs found").toEqual([]);
  });

  it("checks whether every quest group exists", () => {
    for (const { id, groupId } of quests) {
      if (!groupId) continue;
      expect(getGroupData(groupId), `Quest "${id}" references missing group "${groupId}"`).toBeTruthy();
    }
  });

  it("checks whether every quest reference exists", () => {
    for (const quest of quests) {
      const { id, blockers = [] } = quest;
      expect(new Set(blockers).size, `Quest "${id}" contains duplicate blockers`).toBe(blockers.length);

      for (const blockerId of blockers) {
        expect(getQuestData(blockerId), `Quest "${id}" references missing blocker "${blockerId}"`).toBeTruthy();
        expect(blockerId, `Quest "${id}" references itself as a blocker`).not.toBe(id);
      }
    }
  });

  it("checks whether quest dependencies contain cycles", () => {
    const visited = new Set<string>();
    const visiting = new Set<string>();

    function visit(questId: string): void {
      if (visiting.has(questId)) throw new Error(`Dependency cycle detected at quest "${questId}"`);
      if (visited.has(questId)) return;

      visiting.add(questId);

      const quest = getQuestData(questId);
      for (const blockerId of quest?.blockers ?? []) visit(blockerId);

      visiting.delete(questId);
      visited.add(questId);
    }

    for (const quest of quests) visit(quest.id);
  });
});
