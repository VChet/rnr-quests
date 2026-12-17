<template>
  <g
    class="map-point"
    :class="[marker.type, { selected: marker.id === selectedPoint }]"
    :transform="`translate(${marker.coords.x} ${marker.coords.y})`"
    :data-point-id="marker.id"
    role="button"
    tabindex="0"
  >
    <title>
      {{ typeLabels[marker.type] }}: {{ marker.quests.map((quest) => quest.title).join(", ") }}
    </title>

    <map-point-shape :marker :selected-point />
  </g>
</template>
<script setup lang="ts">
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
</script>
<style>
.map-point {
  cursor: pointer;
  outline: none;
  .shape {
    stroke: #fff;
    stroke-width: 8;
    paint-order: stroke;
  }
  &:hover .shape {
    stroke-width: 12;
  }
  &.acquisition .shape {
    fill: var(--orange);
  }
  &.start .shape {
    fill: var(--cyan);
  }
  &.finish .shape {
    fill: var(--green);
  }
  &.union .shape {
    fill: var(--purple);
  }
  &.selected .shape {
    fill: var(--accent);
  }
}
</style>
