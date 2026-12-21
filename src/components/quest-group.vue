<template>
  <li class="quest-group">
    <accordion :id="groupId">
      <template #summary>
        <header>
          <div>
            <h2>
              {{ groupData?.title }}
              <span class="no-wrap">
                ({{ completedCount }} / {{ trackableQuests.length }})
              </span>
            </h2>
            <p v-if="groupData?.description">
              {{ groupData.description }}
            </p>
          </div>
          <button type="button" @click="resetGroup">
            {{ completedCount > 0 ? 'Сбросить' : 'Выполнить' }}
          </button>
        </header>
      </template>

      <ul>
        <quest-item v-for="quest in quests" :key="quest.id" :quest />
      </ul>
    </accordion>
  </li>
</template>
<script setup lang="ts">
import { computed, inject } from "vue";
import { confirmKey } from "@/helpers/confirm";
import { getGroupData, getGroupQuests } from "@/helpers/quests";
import { usePlayerStore } from "@/stores/player";
import { useSettings } from "@/stores/settings";
import type { Quest, QuestGroup } from "@/types";
import Accordion from "./accordion.vue";
import QuestItem from "@/components/quest-item.vue";

interface Props {
  quests: Quest[]
  groupId: QuestGroup["id"]
}
const props = defineProps<Props>();

const { settings } = useSettings();
const { completedQuests, toggleGroupState } = usePlayerStore();

const groupData = getGroupData(props.groupId);
const trackableQuests = computed<Quest[]>(() => {
  return getGroupQuests(props.groupId).filter(({ flags }) => (
    (settings.value.showBgPlus || !flags?.requiresBgPlus) &&
    (settings.value.showMonsterCup || !flags?.requiresMonsterCup)
  ));
});
const completedCount = computed<number>(() => {
  return trackableQuests.value.filter(({ id }) => completedQuests.value.has(id)).length;
});

const confirmDialog = inject(confirmKey);
function resetGroup() {
  if (!confirmDialog) return;
  const isReset = completedCount.value > 0;
  const title = isReset ? "Сбросить прогресс группы?" : "Выполнить все задания?";
  const message = `Все задания группы "${groupData?.title}" будут отмечены как ${isReset ? "невыполненные" : "выполненные"}.`;
  const confirmText = isReset ? "Сбросить" : "Выполнить";

  confirmDialog.ask({ title, message, confirmText, action: () => { toggleGroupState(trackableQuests.value); } });
}
</script>
<style>
.quest-group {
  background-color: var(--surface);
  border: 0.125rem solid var(--border);
  border-radius: var(--radius);
  summary > header {
    display: grid;
    grid-template-columns: 1fr min-content;
    gap: 0.75rem;
    align-items: center;
    justify-content: space-between;
    h2 {
      font-size: 1.25rem;
    }
  }
}
</style>
