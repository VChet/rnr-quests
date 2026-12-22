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

    <map-point-shape
      :type="marker.type"
      :coords="marker.coords"
      :count="marker.quests.length"
      :class="{ selected }"
    />
  </g>
</template>
<script setup lang="ts">
import type { MapMarker } from "@/types/map";
import MapPointShape from "./map-point-shape.vue";

interface Props {
  marker: MapMarker
  selected: boolean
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
}
</style>
