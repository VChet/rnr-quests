<template>
  <a v-if="quest" :href="`#${questId}`" class="quest-link" :style>
    <icon-puzzle
      v-if="quest.flags?.requiresBgPlus"
      style="color: var(--purple);"
      title="Требуется BGPlus"
    />
    <icon-tir
      v-if="quest.flags?.requiresMonsterCup"
      style="color: var(--purple);"
      title="Требуется дополнение Большие гонки"
    />
    {{ quest?.title }}
  </a>
</template>
<script setup lang="ts">
import { computed, type CSSProperties } from "vue";
import { IconPuzzle, IconTir } from "@tabler/icons-vue";
import { getQuestData } from "@/helpers/quests";
import { usePlayerStore } from "@/stores/player";
import type { Quest } from "@/types";

const props = defineProps<{ questId: Quest["id"] }>();
const quest = getQuestData(props.questId);

const { isQuestCompleted } = usePlayerStore();

const style = computed<CSSProperties>(() => ({
  color: isQuestCompleted(props.questId) ? "var(--green)" : undefined
}));
</script>
