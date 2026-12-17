<template>
  <circle v-if="type === 'acquisition' || type === 'union'" :r="markerSize / 2" />
  <rect
    v-else-if="type === 'start'"
    :x="-markerSize / 2"
    :y="-markerSize / 2"
    :width="markerSize"
    :height="markerSize"
    rx="1"
  />
  <path v-else-if="type === 'finish'" :d="composeTrianglePath(markerSize)" />
</template>
<script setup lang="ts">
import { computed } from "vue";
import { isCityPoint } from "@/constants/map";
import { composeTrianglePath, MARKER_SIZE } from "@/helpers/map";
import type { MapMarker } from "@/types/map";

interface Props {
  type: MapMarker["type"]
  coords: MapMarker["coords"]
}
const props = defineProps<Props>();
const markerSize = computed(() => isCityPoint(props.coords) ? MARKER_SIZE : MARKER_SIZE / 3);
</script>
<style>
.shape {
  stroke: #fff;
  stroke-width: 8;
  paint-order: stroke;
  transition: transform 300ms ease;
  &:hover {
    transform: scale(1.25);
  }
  &.acquisition {
    fill: var(--acquisition);
  }
  &.start {
    fill: var(--start);
  }
  &.finish {
    fill: var(--finish);
  }
  &.union {
    fill: var(--union);
  }
  &.selected {
    fill: var(--accent);
  }
}
</style>
