<template>
  <a :href="`#${questId}`" class="quest-link" :style>
    <icon-puzzle v-if="data?.flags?.requiresBgPlus" style="color: var(--purple);" title="Требуется BGPlus" />
    {{ data?.title }}
  </a>
</template>
<script setup lang="ts">
import { computed, type CSSProperties } from "vue";
import { IconPuzzle } from "@tabler/icons-vue";
import { getQuestData } from "@/helpers/quests";
import { usePlayerStore } from "@/stores/player";
import type { Quest } from "@/types";

const props = defineProps<{ questId: Quest["id"] }>();
const data = getQuestData(props.questId);

const { isQuestCompleted } = usePlayerStore();

const style = computed<CSSProperties>(() => ({
  color: isQuestCompleted(props.questId) ? "var(--green)" : undefined
}));
</script>
