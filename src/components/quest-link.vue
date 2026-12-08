<template>
  <a :href="`#${questId}`" class="quest-link" :style>
    <icon-puzzle v-if="data?.flags?.requiresBgPlus" class="info" title="Требуется BGPlus" />
    {{ data?.title }}
  </a>
</template>
<script setup lang="ts">
import { computed } from "vue";
import { IconPuzzle } from "@tabler/icons-vue";
import { getQuestData } from "@/helpers/quests";
import { usePlayerStore } from "@/stores/player";
import type { Quest } from "@/types";

const props = defineProps<{ questId: Quest["id"] }>();
const data = getQuestData(props.questId);

const { isQuestCompleted } = usePlayerStore();

const style = computed(() => ({
  color: isQuestCompleted(props.questId) ? "var(--success)" : "inherit"
}));
</script>
