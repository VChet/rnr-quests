<template>
  <g
    class="map-point"
    :transform="`translate(${marker.coords.x} ${marker.coords.y})`"
    :data-point-id="marker.id"
    role="button"
    tabindex="0"
  >
    <title>
      {{ typeLabels[marker.type] }}: {{ marker.quests.map((quest) => quest.title).join(", ") }}
    </title>

    <map-point-shape :type="marker.type" :coords="marker.coords" :class="shapeClassList" />
    <text
      v-if="marker.type === 'union'"
      class="quest-count"
      :class="{ compact: !isCityPoint(marker.coords) }"
      x="0"
      y="0"
      text-anchor="middle"
      dominant-baseline="central"
    >
      {{ marker.quests.length }}
    </text>
  </g>
</template>
<script setup lang="ts">
import { computed } from "vue";
import { isCityPoint } from "@/constants/map";
import type { MapMarker } from "@/types/map";
import MapPointShape from "./map-point-shape.vue";

interface Props {
  marker: MapMarker
  selectedPoint: MapMarker["id"] | null
}
const props = defineProps<Props>();

const typeLabels: Record<MapMarker["type"], string> = {
  acquisition: "Получение",
  start: "Начало",
  finish: "Завершение",
  union: "Несколько"
};

const shapeClassList = computed(() => ({
  shape: true,
  [props.marker.type]: true,
  selected: props.marker.id === props.selectedPoint
}));
</script>
<style>
.map-point {
  cursor: pointer;
  outline: none;
  .quest-count {
    font-size: 16px;
    font-weight: 700;
    pointer-events: none;
    fill: #fff;
    transform-origin: center;
    transform-box: fill-box;
    transition: transform 300ms ease;
    .map-point:hover & {
      transform: scale(1.25);
    }
    &.compact {
      font-size: 0.375rem;
      font-weight: normal;
    }
  }
}
</style>
