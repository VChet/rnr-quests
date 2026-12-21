<template>
  <main class="container main-container">
    <quest-filters />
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
import { SIDE_QUESTS_ID } from "@/data/quest-groups";
import questsData from "@/data/quests";
import { usePlayerStore } from "@/stores/player";
import { useSettings } from "@/stores/settings";
import type { Quest } from "@/types";
import QuestFilters from "@/components/quest-filters.vue";
import QuestGroup from "@/components/quest-group.vue";

const { settings } = useSettings();
const { completedQuests, isQuestCompleted, isQuestBlocked } = usePlayerStore();

definePage({ name: "Задания" });

const trackableQuests = computed<Quest[]>(() => {
  return questsData.filter(({ flags }) => (
    (settings.value.showBgPlus || !flags?.requiresBgPlus) &&
    (settings.value.showMonsterCup || !flags?.requiresMonsterCup)
  ));
});

const displayedQuests = computed<Quest[]>(() => {
  return trackableQuests.value.filter((quest) => {
    if (!settings.value.showCompleted && isQuestCompleted(quest.id)) return false;
    if (!settings.value.showBlocked && isQuestBlocked(quest)) return false;
    return true;
  });
});

const questChains = computed(() => {
  return displayedQuests.value.reduce<Record<string, Quest[]>>((acc, quest) => {
    const key = quest.groupId ?? SIDE_QUESTS_ID;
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
  .progress {
    font-size: 1.25rem;
  }
  .quest-chain-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
}
</style>
