<template>
  <component
    :is="isMap ? 'span' : 'a'"
    v-if="quest"
    :href="isMap ? undefined : `#${questId}`"
    class="inline quest-link"
    :style
  >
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
  </component>
</template>
<script setup lang="ts">
import { computed, type CSSProperties } from "vue";
import { IconPuzzle, IconTir } from "@tabler/icons-vue";
import { getQuestData } from "@/helpers/quests";
import { usePlayerStore } from "@/stores/player";
import type { Quest } from "@/types/quests";

interface Props {
  questId: Quest["id"]
  isMap?: boolean
}
const props = withDefaults(defineProps<Props>(), { isMap: false });

const quest = getQuestData(props.questId);

const { isQuestCompleted } = usePlayerStore();
const style = computed<CSSProperties>(() => ({
  color: isQuestCompleted(props.questId) ? "var(--green)" : undefined
}));
</script>
<style>
.quest-link {
  font-style: italic;
  font-weight: bold;
  text-decoration: none;
}
</style>
