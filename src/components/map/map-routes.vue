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

  <circle
    v-for="point in startPoints"
    :key="`${point.id}-point`"
    class="quest-route-point"
    :cx="point.to.x"
    :cy="point.to.y"
    :r="12"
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

const startPoints = computed(() => {
  return routes.value.filter(({ type }) => type === "to-start").map(({ id, to }) => ({ id, to }));
});
</script>
<style>
.quest-route {
  stroke: #ffc107;
  stroke-width: 8;
  stroke-linecap: round;
  marker-end: url("#quest-route-arrow");
  &.to-start {
    marker-end: none;
  }
  &.to-finish {
    stroke: #ff3030;
  }
}
.quest-route-point {
  fill: #ff3030;
  stroke: #fff;
  stroke-width: 2;
}
</style>
