<template>
  <g class="shape" :class="type">
    <rect v-if="type === 'start'" :x="-size / 2" :y="-size / 2" :width="size" :height="size" rx="1" />
    <circle v-else :r="size / 2" />
    <text
      v-if="type === 'union'"
      class="quest-count"
      :class="{ compact: !isCityPoint(props.coords) }"
      x="0"
      y="0"
      text-anchor="middle"
      dominant-baseline="central"
    >
      {{ props.count }}
    </text>
  </g>
</template>
<script setup lang="ts">
import { computed } from "vue";
import { isCityPoint } from "@/constants/map";
import { MARKER_SIZE } from "@/helpers/map";
import type { MapMarker } from "@/types/map";

interface Props {
  type: MapMarker["type"]
  coords: MapMarker["coords"]
  count?: number
}
const props = defineProps<Props>();
const size = computed(() => isCityPoint(props.coords) ? MARKER_SIZE : MARKER_SIZE / 3);
</script>
<style>
.shape {
  stroke: var(--white);
  stroke-width: 8;
  paint-order: stroke;
  transform-origin: center;
  transform-box: fill-box;
  transition: transform 300ms ease;
  &:hover,
  &.selected {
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
  .quest-count {
    font-size: 1.5rem;
    font-weight: 700;
    pointer-events: none;
    fill: var(--white);
    stroke: none;
    &.compact {
      font-size: 0.5rem;
      font-weight: normal;
    }
  }
}
</style>
