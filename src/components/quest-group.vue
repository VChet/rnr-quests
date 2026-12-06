<template>
  <li class="quest-group">
    <accordion>
      <template #summary>
        <header>
          <h2>
            {{ groupData?.title }}
            ({{ getCompletedQuestsInGroup(groupId) }} / {{ quests.length }})
          </h2>
          <button type="button" @click="toggleGroupState(quests)">
            {{ getCompletedQuestsInGroup(groupId) > 0 ? 'Сбросить' : 'Выполнить' }} все
          </button>
        </header>
        <p v-if="groupData?.description">
          {{ groupData.description }}
        </p>
      </template>

      <ul>
        <quest-item v-for="quest in quests" :key="quest.id" :quest />
      </ul>
    </accordion>
  </li>
</template>
<script setup lang="ts">
import { getGroupData } from "@/helpers/quests";
import { usePlayerStore } from "@/stores/player";
import type { Quest, QuestGroup } from "@/types";
import Accordion from "./accordion.vue";
import QuestItem from "@/components/quest-item.vue";

interface Props {
  quests: Quest[]
  groupId: QuestGroup["id"]
}
const props = defineProps<Props>();

const { getCompletedQuestsInGroup, toggleGroupState } = usePlayerStore();

const groupData = getGroupData(props.groupId);
</script>
<style>
.quest-group {
  border: 1px solid var(--base-dimmed);
  border-radius: var(--radius);
  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
}
</style>
