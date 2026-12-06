<template>
  <a :href="`#${questId}`" :style="{ color: isQuestCompleted(questId) ? 'var(--success)' : 'inherit' }">
    {{ data?.title }}
  </a>
</template>
<script setup lang="ts">
import { getQuestData } from "@/helpers/quests";
import { usePlayerStore } from "@/stores/player";
import type { Quest } from "@/types";

const props = defineProps<{ questId: Quest["id"] }>();
const data = getQuestData(props.questId);

const { isQuestCompleted } = usePlayerStore();
</script>
