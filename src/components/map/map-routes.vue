<template>
  <line
    v-for="route in routes"
    :key="route.id"
    class="quest-route"
    :class="route.type"
    :x1="route.from.x"
    :y1="route.from.y"
    :x2="route.to.x"
    :y2="route.to.y"
  />

  <defs>
    <marker
      id="quest-route-arrow"
      viewBox="0 0 16 16"
      refX="5"
      refY="5"
      markerWidth="4"
      markerHeight="12"
      orient="auto"
    >
      <path d="M 0 0 L 10 5 L 0 10 z" fill="context-stroke" />
    </marker>
    <marker
      id="quest-route-point"
      viewBox="-12 -12 24 24"
      refX="0"
      refY="0"
      markerWidth="24"
      markerHeight="24"
      markerUnits="userSpaceOnUse"
      orient="0"
      overflow="visible"
    >
      <circle class="quest-route-point" cx="0" cy="0" r="12" />
    </marker>
  </defs>
</template>
<script setup lang="ts">
import { computed } from "vue";
import type { MapMarker, MapRoute } from "@/types/map";

interface Props {
  marker: MapMarker | null
}
const props = defineProps<Props>();

const isSamePoint = (a: MapMarker["coords"], b: MapMarker["coords"]) => a.x === b.x && a.y === b.y;

const routes = computed<MapRoute[]>(() => {
  if (props.marker?.type !== "acquisition") return [];

  const [quest] = props.marker.quests;

  const [startEntry] = quest.locations.start;
  if (startEntry && !startEntry.mapPoint) return []; // Ignore routes with start without coordinates

  const acquisition = props.marker.coords;
  const start = startEntry?.mapPoint;
  const [finish] = quest.locations.finish.flatMap(({ mapPoint }) => mapPoint ? [mapPoint] : []);
  if (!finish) return [];

  const candidates = start ?
    [
      { id: `${quest.id}-acquisition-start`, type: "to-start" as const, from: acquisition, to: start },
      { id: `${quest.id}-start-finish`, type: "to-finish" as const, from: start, to: finish }
    ] :
    [{ id: `${quest.id}-acquisition-finish`, type: "to-finish" as const, from: acquisition, to: finish }];

  return candidates.filter(({ from, to }) => !isSamePoint(from, to));
});
</script>
<style>
@keyframes route-flow { to { stroke-dashoffset: -32; } }
.quest-route {
  stroke: var(--accent);
  stroke-width: 10;
  stroke-linecap: round;
  stroke-dasharray: 16 16;
  marker-end: url("#quest-route-arrow");
  animation: route-flow 1s linear infinite;
  &.to-start {
    marker-end: url("#quest-route-point");
  }
}
.quest-route-point {
  fill: var(--accent);
  stroke: #fff;
  stroke-width: 2;
}
</style>
