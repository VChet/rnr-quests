<template>
  <main class="container main-container">
    <div class="filters">
      <label>
        <input v-model="settings.showBgPlus" type="checkbox">
        Отображать задания <b style="color: var(--amber);">BGPlus</b>
      </label>
      <label>
        <input v-model="settings.showCompleted" type="checkbox">
        Отображать <b style="color: var(--green);">выполненные</b> задания
      </label>
      <label>
        <input v-model="settings.showBlocked" type="checkbox">
        Отображать <b style="color: var(--red);">заблокированные</b> задания
      </label>
    </div>
    <p class="progress">
      Выполнено {{ completedCount }} из {{ trackableQuests.length }}
      ({{ progressPercentage }})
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

const trackableQuests = computed(() => {
  return questsData.filter((quest) => settings.value.showBgPlus || !quest.flags?.requiresBgPlus);
});

const displayedQuests = computed(() => {
  return trackableQuests.value.filter((quest) => {
    if (!settings.value.showCompleted && isQuestCompleted(quest.id)) return false;
    if (!settings.value.showBlocked && isQuestBlocked(quest)) return false;
    return true;
  });
});

const questChains = computed(() => {
  return displayedQuests.value.reduce<Record<string, Quest[]>>((acc, quest) => {
    const key = quest.groupId ?? "non-serial";
    if (!acc[key]) acc[key] = [];
    acc[key].push(quest);
    return acc;
  }, {});
});

// Progress
const completedCount = computed(() => {
  return trackableQuests.value.filter(({ id }) => completedQuests.value.has(id)).length;
});
const PercentFormatter = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 });
const progressPercentage = computed<string>(() => {
  const value = completedCount.value / trackableQuests.value.length * 100;
  return `${PercentFormatter.format(value)}%`;
});
</script>
<style>
.main-container {
  display: grid;
  flex: 1;
  gap: 1.5rem;
  align-content: start;
  padding-block: 1.5rem;
  .progress {
    font-size: 1.25rem;
  }
  .filters {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
  }
  .quest-chain-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
}
</style>
