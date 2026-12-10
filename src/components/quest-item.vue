<template>
  <li :id="quest.id" class="quest-item" :class="classList">
    <section>
      <h3>
        <span class="icons">
          <icon-puzzle v-if="quest.flags?.requiresBgPlus" class="info" title="Требуется BGPlus" />
          <icon-tir v-if="quest.flags?.requiresBigRace" class="info" title="Требуется дополнение Большие гонки" />
          <icon-golf v-if="quest.flags?.requiresStoryCompletion" title="Требуется завершение сюжетной линии" />
          <icon-clock-search v-if="quest.flags?.shortAcquisitionTimer" class="danger" title="Мало времени на получение задания" />
          <icon-clock v-if="quest.flags?.shortDeliveryTimer" class="danger" title="Мало времени на доставку" />
          <component :is="typeData.icon" class="type" :title="typeData.text" />
        </span>
        {{ quest.title }}
        <span class="giver">{{ quest.giver }}</span>
      </h3>

      <a v-if="quest.walkthrough" :href="quest.walkthrough" target="_blank" class="youtube">
        <icon-brand-youtube />
        YouTube
      </a>

      <div v-if="quest.blockers?.length" class="blockers">
        <icon-barrier-block />
        Доступен после
        <div class="dependencies">
          <quest-link v-for="parentId in quest.blockers" :key="parentId" :quest-id="parentId" />
        </div>
      </div>
      <div v-if="hasQuestChildren(quest.id)" class="blockers">
        <icon-barrier-block-off />
        Открывает
        <div class="dependencies">
          <quest-link v-for="child in getQuestChildren(quest.id)" :key="child.id" :quest-id="child.id" />
        </div>
      </div>

      <div class="locations">
        <p>
          <component :is="acquisitionData.icon" />
          {{ acquisitionData.text }}
        </p>

        <h4>Получение</h4>
        <ul>
          <li v-for="(acquisition, index) in quest.locations.acquisition" :key="`${quest.id}-acquisition-${index}`">
            {{ acquisition.description }}
          </li>
        </ul>

        <div v-if="quest.locations.start.length">
          <h4>Начало</h4>
          <ul>
            <li v-for="(start, index) in quest.locations.start" :key="`${quest.id}-start-${index}`">
              {{ start.description }}
            </li>
          </ul>
        </div>

        <h4>Завершение</h4>
        <ul>
          <li v-for="(finish, index) in quest.locations.finish" :key="`${quest.id}-finish-${index}`">
            {{ finish.description }}
          </li>
        </ul>

        <p v-if="quest.notes">
          <icon-notes />
          {{ quest.notes }}
        </p>
      </div>
    </section>
    <label>
      <input
        v-model="completedQuests"
        type="checkbox"
        :value="quest.id"
        :aria-label="`Отметить ${quest.title} как выполненный`"
      >
    </label>
  </li>
</template>
<script setup lang="ts">
import { computed } from "vue";
import {
  IconBarrierBlock,
  IconBarrierBlockOff,
  IconBeer,
  IconBox,
  IconBrandYoutube,
  IconBubbleText,
  IconClock,
  IconClockSearch,
  IconGolf,
  IconNotes,
  IconPhoneIncoming,
  IconPuzzle,
  IconRadio,
  IconSemiTrailer,
  IconThumbUp,
  IconTir,
  IconUser
} from "@tabler/icons-vue";
import { getQuestChildren, hasQuestChildren } from "@/helpers/quests";
import { usePlayerStore } from "@/stores/player";
import type { Quest } from "@/types";
import QuestLink from "./quest-link.vue";

interface Props {
  quest: Quest
}
const props = defineProps<Props>();

const { completedQuests, isQuestCompleted, isQuestBlocked } = usePlayerStore();

const typeData = (() => {
  switch (props.quest.type) {
    case "passenger": return { text: "Пассажир", icon: IconUser };
    case "parcel": return { text: "Посылка", icon: IconBox };
    case "trailer": return { text: "Груз", icon: IconSemiTrailer };
    case "other": default: return { text: "Прочее", icon: IconBubbleText };
  }
})();

const acquisitionData = (() => {
  switch (props.quest.acquisition) {
    case "radio": return { text: "СВ-радио", icon: IconPhoneIncoming };
    case "news": return { text: "Срочные новости", icon: IconRadio };
    case "roadside": return { text: "Попутчик", icon: IconThumbUp };
    case "bar": return { text: "Бар", icon: IconBeer };
    case "other": default: return { text: "Прочее", icon: IconBubbleText };
  }
})();

const classList = computed<Record<string, boolean>>(() => ({
  blocked: isQuestBlocked(props.quest),
  completed: isQuestCompleted(props.quest.id)
}));
</script>
<style>
.quest-item {
  display: grid;
  grid-template-columns: 1fr min-content;
  gap: 0.75rem;
  align-items: center;
  padding: 0.5rem;
  &.blocked {
    background: linear-gradient(to right, transparent 50%, #aaa);
  }
  &.completed {
    background: linear-gradient(to right, transparent 50%, var(--success));
  }
  h3 {
    display: inline-flex;
    gap: 0.5rem;
    align-items: baseline;
    .giver {
      font-size: 0.75rem;
    }
  }
  a {
    font-style: italic;
    font-weight: bold;
    text-decoration: none;
  }
  .danger,
  .danger > svg {
    stroke: var(--danger);
  }
  .info,
  .info > svg {
    stroke: var(--info);
  }
  .blockers {
    margin-block: 0.5rem;
    .dependencies {
      display: inline-flex;
      gap: 0.5rem;
    }
  }
  .youtube {
    display: block;
    color: #f03;
    svg {
      width: 1rem;
      height: 1rem;
    }
  }
  .locations {
    ul:not(:has(:only-child)) {
      padding-left: 1rem;
      list-style: disc;
    }
  }
}
</style>
