<template>
  <main class="container main-container">
    <div class="filters">
      <label>
        <input v-model="settings.showBgPlus" type="checkbox">
        Отображать задания <b style="color: var(--info);">BGPlus</b>
      </label>
      <label>
        <input v-model="settings.showCompleted" type="checkbox">
        Отображать <b style="color: var(--success);">выполненные</b> задания
      </label>
      <label>
        <input v-model="settings.showBlocked" type="checkbox">
        Отображать <b>заблокированные</b> задания
      </label>
    </div>
    <p class="progress">
      Выполнено {{ completedQuests.size }} из {{ filteredQuests.length }}
      ({{ progress }})
    </p>
    <ul class="quest-chain-list">
      <quest-group v-for="(quests, groupId) of questChains" :key="groupId" :quests :group-id />
    </ul>
  </main>
</template>
<script setup lang="ts">
import { computed } from "vue";
import questsData from "@/data/quests";
import { usePlayerStore } from "@/stores/player";
import type { Quest } from "@/types";
import QuestGroup from "@/components/quest-group.vue";

const { completedQuests, settings, isQuestCompleted, isQuestBlocked } = usePlayerStore();

definePage({ name: "Задания" });

const filteredQuests = computed(() => {
  return questsData.filter((quest) => {
    if (!settings.value.showBgPlus && quest.flags?.requiresBgPlus) return false;
    if (!settings.value.showCompleted && isQuestCompleted(quest.id)) return false;
    if (!settings.value.showBlocked && isQuestBlocked(quest)) return false;
    return true;
  });
});

const questChains = computed(() => {
  return filteredQuests.value.reduce<Record<string, Quest[]>>((acc, quest) => {
    const key = quest.groupId ?? "non-serial";
    if (!acc[key]) acc[key] = [];
    acc[key].push(quest);
    return acc;
  }, {});
});

const PercentFormatter = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 });
const progress = computed<string>(() => {
  const value = completedQuests.value.size / filteredQuests.value.length * 100;
  return `${PercentFormatter.format(value)}%`;
});
</script>
<style>
.main-container {
  display: grid;
  flex: 1;
  gap: 1.5rem;
  align-content: start;
  .progress {
    font-size: 1.5rem;
  }
  .filters {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    margin-block: 1rem;
  }
  .quest-chain-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
}
</style>
