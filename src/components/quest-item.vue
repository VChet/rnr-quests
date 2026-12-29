<template>
  <li :id="quest.id" class="quest-item">
    <header class="quest-header" :style="titleStyle">
      <div class="quest-title">
        <component :is="typeData.icon" :title="typeData.text" />
        <h3>{{ quest.title }}</h3>
        <button
          v-if="isMap"
          type="button"
          class="show-route"
          title="Показать маршрут на карте"
          @click="emit('selectQuest')"
        >
          <icon-zoom-pan />
        </button>
      </div>

      <div class="state">
        <badge v-if="isBlocked" type="danger">
          Заблокировано
        </badge>
        <badge v-else-if="isCompleted" type="success">
          Выполнено
        </badge>

        <label>
          <input
            v-model="completedQuests"
            type="checkbox"
            :value="quest.id"
            :title="`Отметить ${quest.title} как выполненный`"
            @click="handleCompletion"
          >
        </label>
      </div>
    </header>

    <section class="quest-body">
      <badge v-if="showId" @click="copy(quest.id)">
        {{ quest.id }}
      </badge>

      <div class="inline giver">
        <badge type="info">
          <component :is="offerData.icon" />
          {{ offerData.text }}
        </badge>
        <b>{{ quest.giver }}</b>
      </div>

      <div v-if="quest.flags || quest.parentFor || quest.walkthrough" class="badges">
        <badge v-if="quest.flags?.requiresBgPlus" type="highlight" title="Требуется BGPlus">
          <icon-puzzle /> BGPlus
        </badge>
        <badge v-if="quest.flags?.requiresMonsterCup" type="highlight" title="Требуется дополнение Большие гонки">
          <icon-tir /> Большие гонки
        </badge>
        <badge v-if="quest.flags?.shortOfferTimer" type="danger" title="Мало времени на получение задания">
          <icon-clock /> Мало времени на получение
        </badge>
        <badge v-if="quest.flags?.shortDeliveryTimer" type="danger" title="Мало времени на доставку">
          <icon-bolt /> Мало времени на выполнение
        </badge>
        <badge v-if="quest.parentFor" type="warning" title="Начинает следующее задание">
          <icon-link />
          Начинает <quest-link :quest-id="quest.parentFor" :is-map />
        </badge>
        <a v-if="quest.walkthrough" :href="quest.walkthrough" target="_blank">
          <badge type="info">
            <icon-brand-youtube />
            YouTube
          </badge>
        </a>
      </div>

      <section v-if="quest.blockers || hasQuestChildren(quest.id)" class="blockers">
        <div v-if="quest.blockers?.length" class="card">
          Доступно после
          <div class="dependencies">
            <template v-for="(group, groupIndex) in getBlockerGroups(quest.blockers)" :key="groupIndex">
              <template v-for="(blockerId, blockerIndex) in group" :key="blockerId">
                <span v-if="blockerIndex > 0">или</span>
                <quest-link :quest-id="blockerId" :is-map />
              </template>
            </template>
          </div>
        </div>
        <div v-if="hasQuestChildren(quest.id)" class="card">
          Открывает
          <div class="dependencies">
            <quest-link v-for="child in getQuestChildren(quest.id)" :key="child.id" :quest-id="child.id" :is-map />
          </div>
        </div>
      </section>

      <section class="locations">
        <div v-if="quest.locations.offer.length" class="card offer">
          <h4 class="inline">
            <icon-circle-dot />
            Получение
          </h4>
          <ul>
            <li v-for="(offer, index) in uniqueLocations(quest.locations.offer)" :key="offer.id ?? `${quest.id}-offer-${index}`">
              {{ offer.description }}
            </li>
          </ul>
        </div>

        <div v-if="quest.locations.pickup.length" class="card pickup">
          <h4 class="inline">
            <icon-map-pin />
            Начало
          </h4>
          <ul>
            <li v-for="(pickup, index) in uniqueLocations(quest.locations.pickup)" :key="pickup.id ?? ` ${quest.id}-pickup-${index}`">
              {{ pickup.description }}
            </li>
          </ul>
        </div>

        <div v-if="quest.locations.finish.length" class="card finish">
          <h4 class="inline">
            <icon-flag />
            Завершение
          </h4>
          <ul>
            <li v-for="(finish, index) in uniqueLocations(quest.locations.finish)" :key="finish.id ?? `${quest.id}-finish-${index}`">
              {{ finish.description }}
            </li>
          </ul>
        </div>
      </section>

      <div v-if="quest.notes" v-show="!isCompleted" class="inline card">
        <icon-notes />
        {{ quest.notes }}
      </div>
    </section>
  </li>
</template>
<script setup lang="ts">
import { computed, inject, type CSSProperties } from "vue";
import { useClipboard, useLocalStorage } from "@vueuse/core";
import {
  IconBolt,
  IconBrandYoutube,
  IconBubbleText,
  IconCircleDot,
  IconClock,
  IconFlag,
  IconLink,
  IconMapPin,
  IconNews,
  IconNotes,
  IconPackage,
  IconPhoneIncoming,
  IconPuzzle,
  IconRadio,
  IconRoad,
  IconSemiTrailer,
  IconTir,
  IconToolsKitchen2,
  IconUser,
  IconZoomPan
} from "@tabler/icons-vue";
import { confirmKey } from "@/helpers/confirm";
import { getBlockerGroups, getQuestChildren, hasQuestChildren } from "@/helpers/quests";
import { usePlayerStore } from "@/stores/player";
import type { Quest, QuestLocation } from "@/types";
import Badge from "./badge.vue";
import QuestLink from "./quest-link.vue";

interface Props {
  quest: Quest
  isMap?: boolean
}
interface Emits {
  selectQuest: []
}
const props = withDefaults(defineProps<Props>(), { isMap: false });
const emit = defineEmits<Emits>();

function uniqueLocations(locations: QuestLocation[]): QuestLocation[] {
  const seen = new Set<string>();
  return locations.filter(({ description, mapPoint }) => {
    const key = JSON.stringify([description, mapPoint.x, mapPoint.y]);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

const { completedQuests, isQuestCompleted, isQuestBlocked } = usePlayerStore();

const isCompleted = computed<boolean>(() => isQuestCompleted(props.quest.id));
const isBlocked = computed<boolean>(() => isQuestBlocked(props.quest));

const confirmDialog = inject(confirmKey);
function handleCompletion(event: MouseEvent): void {
  if (!props.isMap || !confirmDialog) return;

  event.preventDefault();

  const shouldComplete = !isCompleted.value;
  confirmDialog.ask({
    title: shouldComplete ? "Отметить выполненным?" : "Снять отметку о выполнении?",
    message: `"${props.quest.title}" будет отмечено как ${shouldComplete ? "выполненное" : "невыполненное"}.`,
    confirmText: shouldComplete ? "Выполнить" : "Снять отметку",
    action: () => {
      const updatedQuests = completedQuests.value;
      if (shouldComplete) updatedQuests.add(props.quest.id);
      else updatedQuests.delete(props.quest.id);
      completedQuests.value = updatedQuests;
    }
  });
}

const titleStyle = computed<CSSProperties>(() => ({
  color: isCompleted.value ? "var(--green)" : isBlocked.value ? "var(--red)" : undefined
}));

const typeData = (() => {
  switch (props.quest.type) {
    case "passenger": return { text: "Пассажир", icon: IconUser };
    case "parcel": return { text: "Посылка", icon: IconPackage };
    case "trailer": return { text: "Груз", icon: IconSemiTrailer };
    case "other": default: return { text: "Прочее", icon: IconBubbleText };
  }
})();

const offerData = (() => {
  switch (props.quest.offer) {
    case "radio": return { text: "СВ-радио", icon: IconPhoneIncoming };
    case "news": return { text: "Срочные новости", icon: IconRadio };
    case "roadside": return { text: "У дороги", icon: IconRoad };
    case "bar": return { text: "Бар", icon: IconToolsKitchen2 };
    case "newspaper": return { text: "Объявление в баре", icon: IconNews };
    case "other": default: return { text: "Прочее", icon: IconBubbleText };
  }
})();

// Dev
const showId = useLocalStorage("show-id", false);
const { copy } = useClipboard();
</script>
<style>
.quest-item {
  padding: 0.75rem 0.5rem;
  + .quest-item {
    border-top: 1px solid var(--border);
  }
  .quest-header {
    display: flex;
    gap: 0.5rem;
    justify-content: space-between;
    min-height: 1.5rem;
    .quest-title {
      display: inline-flex;
      gap: 0.5rem;
      align-items: center;
      h3 {
        font-size: 1.125rem;
      }
      .show-route {
        display: grid;
        place-items: center;
        padding: 0.25rem;
      }
    }
    .state {
      display: inline-flex;
      gap: 1rem;
      align-items: center;
      .badge {
        font-size: 0.75rem;
      }
    }
  }
  .quest-body {
    font-size: 0.875rem;
    .giver {
      display: flex;
      flex-wrap: wrap;
      margin-block: 0.5rem;
      font-size: 0.75rem;
    }
    .badges {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      align-items: center;
      margin-block: 0.5rem;
    }
    .card {
      max-height: 9.5rem;
      padding: 0.25rem 0.5rem;
      overflow-y: auto;
      background: var(--surface-raised);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      li > .tabler-icon-zoom-question {
        color: var(--red);
      }
      &.offer {
        --icon-color: var(--offer);
      }
      &.pickup {
        --icon-color: var(--pickup);
      }
      &.finish {
        --icon-color: var(--finish);
      }
      svg {
        color: var(--icon-color);
      }
      h4 {
        display: flex;
        margin-bottom: 0.25rem;
        font-size: 0.9rem;
      }
      .dependencies {
        display: inline-flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        align-items: center;
      }
    }
    .blockers,
    .locations {
      display: grid;
      gap: 0.25rem;
      align-items: stretch;
      margin-block: 0.5rem;
    }
    .blockers {
      grid-template-columns: repeat(auto-fit, minmax(20rem, 1fr));
      .card {
        display: flex;
        flex-wrap: wrap;
        gap: 0.25rem;
        align-items: center;
      }
    }
    .locations {
      grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
      ul li {
        padding-block: 0.375rem;
        + li {
          border-top: 1px solid var(--border);
        }
      }
    }
  }
}
</style>
