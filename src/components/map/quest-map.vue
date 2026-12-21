<template>
  <section class="quest-map">
    <svg
      class="map-canvas"
      :viewBox
      xmlns="http://www.w3.org/2000/svg"
      role="group"
      @wheel.prevent="onWheel"
      @pointerdown="handlePointerDown"
      @pointermove="handlePointerMove"
      @pointerup="handlePointerUp"
      @pointercancel="handlePointerCancel"
      @lostpointercapture="handlePointerCancel"
    >
      <image :href="mapImage" x="0" y="0" :width="DIMENSIONS.width" :height="DIMENSIONS.height" draggable="false"></image>
      <map-point
        v-for="marker in allMarkers.values()"
        :key="marker.id"
        :marker
        :selected-point="selectedPointId"
        @select="selectPoint"
      />
      <map-routes v-if="selectedQuest && selectedMarker" :quest="selectedQuest" :acquisition="selectedMarker.coords" />
      <g
        v-if="temporaryPoint"
        :transform="`translate(${temporaryPoint.x} ${temporaryPoint.y})`"
        class="temporary-marker"
        pointer-events="none"
      >
        <path :d="composeCrossPath(MARKER_SIZE / 2)"></path>
      </g>

      <foreignObject class="map-legend" x="32" y="32" width="420" height="290" pointer-events="none">
        <div xmlns="http://www.w3.org/1999/xhtml">
          <ul>
            <li><span class="marker acquisition" />Получение задания</li>
            <li><span class="marker start" />Получение груза</li>
            <li><span class="marker finish" />Завершение задания</li>
            <li><span class="marker union" />Несколько заданий</li>
          </ul>
        </div>
      </foreignObject>
    </svg>

    <div class="map-zoom-controls">
      <button type="button" title="Увеличить" @click="zoomIn">
        <icon-plus />
      </button>
      <button type="button" title="Уменьшить" @click="zoomOut">
        <icon-minus />
      </button>
    </div>

    <aside class="map-toolbar">
      <quest-filters class="actions" />

      <ul v-if="markerQuests.length" class="selected-quests">
        <quest-item
          v-for="quest in markerQuests"
          :key="quest.id"
          :quest
          is-map
          @select-quest="selectedQuestId = quest.id"
        />
      </ul>

      <div class="actions help">
        <h2>Помочь с картой</h2>
        <label>
          <input v-model="pointByClick" type="checkbox" @change="clearTemporaryPoint">
          Указывать координаты по клику
        </label>
        <p v-if="pointByClick">
          Нажмите на карту, где требуется поставить метку. Координаты появятся ниже.
          Отправьте их в
          <a href="https://t.me/rnr_quests" target="_blank" title="Группа проекта в Telegram">
            <icon-brand-telegram /> Telegram
          </a>
          вместе с названием квеста.
        </p>
        <p v-else>
          Включите режим, чтобы указать место на карте, которого не хватает для квеста.
        </p>
        <div v-if="temporaryPoint" class="coords">
          <code>{ x: {{ temporaryPoint.x }}, y: {{ temporaryPoint.y }} }</code>
        </div>
      </div>
    </aside>
  </section>
</template>
<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { useThrottleFn } from "@vueuse/core";
import { IconBrandTelegram, IconMinus, IconPlus } from "@tabler/icons-vue";
import mapImage from "@/assets/map.jpg";
import { DIMENSIONS, useMapViewport } from "@/composables/useMapViewport";
import quests from "@/data/quests";
import { convertToMs, round } from "@/helpers/format";
import { composeCrossPath, MARKER_SIZE } from "@/helpers/map";
import { usePlayerStore } from "@/stores/player";
import { useSettings } from "@/stores/settings";
import type { Quest } from "@/types";
import type { MapMarker } from "@/types/map";
import QuestFilters from "../quest-filters.vue";
import QuestItem from "../quest-item.vue";
import MapPoint from "./map-point.vue";
import MapRoutes from "./map-routes.vue";

const { settings, viewport } = useSettings();
const {
  mapViewport,
  viewBox,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onWheel,
  zoomIn,
  zoomOut
} = useMapViewport(viewport.value);

watch(mapViewport, useThrottleFn((mapVP) => {
  viewport.value = {
    x: round(mapVP.x),
    y: round(mapVP.y),
    width: round(mapVP.width),
    height: round(mapVP.height)
  };
}, convertToMs(2, "seconds")));

const DRAG_THRESHOLD = 5;

const pointByClick = ref<boolean>(false);
const temporaryPoint = ref<{ x: number, y: number } | null>(null);

let pointerStart: { id: number, x: number, y: number } | null = null;
let pointerMoved = false;
function handlePointerDown(event: PointerEvent): void {
  if (!event.isPrimary) {
    pointerMoved = true;
    return;
  }
  if (event.button !== 0) return;

  pointerStart = {
    id: event.pointerId,
    x: event.clientX,
    y: event.clientY
  };

  pointerMoved = false;
  onPointerDown(event);
}

function handlePointerMove(event: PointerEvent): void {
  if (pointerStart?.id === event.pointerId && !pointerMoved) {
    const dx = event.clientX - pointerStart.x;
    const dy = event.clientY - pointerStart.y;
    if (Math.hypot(dx, dy) > DRAG_THRESHOLD) pointerMoved = true;
  }
  onPointerMove(event);
}

function handlePointerUp(event: PointerEvent): void {
  const isTap = pointerStart?.id === event.pointerId && !pointerMoved;
  onPointerUp(event);

  if (isTap) {
    const marker = document.elementFromPoint(event.clientX, event.clientY)?.closest<SVGGElement>(".map-point");
    const pointId = marker?.dataset.pointId;

    if (pointId) {
      selectPoint(pointId);
    } else {
      clearSelection();
      if (pointByClick.value) placeTemporaryPoint(event);
    }
  }

  pointerStart = null;
  pointerMoved = false;
}

function handlePointerCancel(event: PointerEvent): void {
  onPointerUp(event);
  pointerStart = null;
  pointerMoved = false;
}

function placeTemporaryPoint(event: PointerEvent): void {
  const svg = event.currentTarget as SVGSVGElement;
  const matrix = svg.getScreenCTM();
  if (!matrix) return;

  const point = svg.createSVGPoint();
  point.x = event.clientX;
  point.y = event.clientY;

  const coordinates = point.matrixTransform(matrix.inverse());

  const x = Math.round(coordinates.x);
  const y = Math.round(coordinates.y);
  if (x < 0 || x > DIMENSIONS.width || y < 0 || y > DIMENSIONS.height) return;

  temporaryPoint.value = { x, y };
}

const selectedPointId = ref<string | null>(null);
const selectedQuestId = ref<Quest["id"] | null>(null);

const { isQuestBlocked, isQuestCompleted } = usePlayerStore();

const allMarkers = computed<Map<string, MapMarker>>(() => {
  const markers = new Map<string, MapMarker>();

  for (const quest of quests) {
    const hideBGPlus = !settings.value.showBgPlus && quest.flags?.requiresBgPlus;
    const hideMonsterCup = !settings.value.showMonsterCup && quest.flags?.requiresMonsterCup;
    const hideBlocked = !settings.value.showBlocked && isQuestBlocked(quest);
    const hideCompleted = !settings.value.showCompleted && isQuestCompleted(quest.id);
    if (hideBGPlus || hideMonsterCup || hideBlocked || hideCompleted) continue;
    for (const location of quest.locations.acquisition) {
      if (!location.mapPoint) continue;

      const { mapPoint } = location;
      const id = `${mapPoint.x}-${mapPoint.y}`;
      const marker = markers.get(id);
      const description = `${quest.title}: ${location.description}`;

      if (marker) {
        if (!marker.quests.some((entry) => entry.id === quest.id)) {
          marker.quests.push(quest);
          marker.type = "union";
        }
        marker.description += `; ${description}`;
        continue;
      }

      markers.set(id, { id, quests: [quest], type: "acquisition", description, coords: mapPoint });
    }
  }

  return markers;
});

const selectedMarker = computed<MapMarker | null>(() => {
  if (!selectedPointId.value) return null;
  return allMarkers.value.get(selectedPointId.value) ?? null;
});
const markerQuests = computed<Quest[]>(() => selectedMarker.value?.quests ?? []);
const selectedQuest = computed<Quest | null>(() => {
  return markerQuests.value.find(({ id }) => id === selectedQuestId.value) ?? null;
});

function selectPoint(pointId: string): void {
  selectedPointId.value = selectedPointId.value === pointId ? null : pointId;
  temporaryPoint.value = null;
}
watch(selectedPointId, (pointId) => {
  if (pointId) {
    selectedQuestId.value = markerQuests.value.length === 1 ? markerQuests.value[0].id : null;
  } else {
    selectedQuestId.value = null;
  }
  temporaryPoint.value = null;
});
function clearSelection(): void {
  selectedPointId.value = null;
}
function clearTemporaryPoint(): void {
  temporaryPoint.value = null;
}
</script>
<style>
.quest-map {
  position: relative;
  display: grid;
  flex: 1;
  grid-template-columns: 2fr 1fr;
  width: 100%;
  min-height: 0;
  overflow: hidden;
  @media (width <= 1100px) {
    grid-template: 1fr 1fr / 1fr;
  }
}
.map-zoom-controls {
  display: none;
  @media (width <= 1100px) {
    position: absolute;
    top: 0.75rem;
    right: 0.75rem;
    z-index: 1;
    display: grid;
    gap: 0.5rem;
    button {
      display: grid;
      place-items: center;
      width: 2.75rem;
      height: 2.75rem;
      background-color: var(--surface);
    }
  }
}
.map-toolbar {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  align-content: start;
  justify-items: start;
  overflow-y: auto;
  .actions, .coords {
    padding: 0.75rem 0.5rem;
  }
  .selected-quests {
    width: 100%;
  }
  .actions {
    flex-direction: column;
    &:last-of-type {
      margin-top: auto;
    }
  }
  .help {
    @media (pointer: coarse) {
      display: none;
    }
    h2 {
      margin-bottom: 0.5rem;
      font-size: 1.125rem;
    }
    p {
      margin-block: 0.5rem;
    }
    .coords {
      display: grid;
      gap: 0.25rem;
      place-items: center;
      font-size: 0.875rem;
      background-color: var(--surface);
      border-radius: 0.25rem;
    }
  }
}
.map-canvas {
  display: block;
  width: 100%;
  height: 100%;
  touch-action: none;
  cursor: grab;
  user-select: none;
  border-right: 1px solid var(--border);
  &:active {
    cursor: grabbing;
  }
  .temporary-marker {
    path {
      stroke: var(--accent);
      stroke-width: 2;
    }
  }
  .map-legend {
    font-size: 2rem;
    div {
      padding: 1.5rem;
      background: var(--surface);
      border-radius: 0.75rem;
      opacity: 0.9;
      ul {
        display: grid;
        gap: 0.5rem;
        li {
          display: flex;
          gap: 1rem;
          align-items: center;
          .marker {
            display: inline-block;
            width: 1.5rem;
            height: 1.5rem;
            background: currentcolor;
            &.acquisition {
              color: var(--acquisition);
              border-radius: 50%;
            }
            &.start {
              color: var(--start);
            }
            &.finish {
              color: var(--finish);
              clip-path: polygon(0 0, 100% 0, 50% 100%);
            }
            &.union {
              color: var(--union);
              border-radius: 50%;
            }
          }
        }
      }
    }
  }
}
</style>
