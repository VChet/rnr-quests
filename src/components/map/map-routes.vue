<template>
  <line
    v-for="route in routes"
    :key="route.id"
    class="quest-route"
    :class="route.target"
    :x1="route.from.x"
    :y1="route.from.y"
    :x2="route.to.x"
    :y2="route.to.y"
  />

  <g
    v-for="route in routes"
    :key="route.id"
    :transform="`translate(${route.to.x} ${route.to.y})`"
  >
    <map-point-shape :type="route.target" :coords="route.to" class="shape" :class="[route.target]" />
  </g>
</template>
<script setup lang="ts">
import { computed } from "vue";
import type { MapMarker, MapRoute } from "@/types/map";
import MapPointShape from "./map-point-shape.vue";

interface Props {
  marker: MapMarker | null
}
const props = defineProps<Props>();

const isSamePoint = (a: MapMarker["coords"], b: MapMarker["coords"]) => a.x === b.x && a.y === b.y;

const routes = computed<MapRoute[]>(() => {
  if (props.marker?.type !== "acquisition") return [];

  const [quest] = props.marker.quests;

  const [startEntry] = quest.locations.start;
  const start = startEntry?.mapPoint;
  if (startEntry && !start) return []; // Ignore routes with start without coordinates

  const finish = quest.locations.finish.find(({ mapPoint }) => mapPoint)?.mapPoint;
  if (!finish) return [];

  const acquisition = props.marker.coords;

  const candidates = start ?
    [
      { id: `${quest.id}-acquisition-start`, target: "start" as const, from: acquisition, to: start },
      { id: `${quest.id}-start-finish`, target: "finish" as const, from: start, to: finish }
    ] :
    [{ id: `${quest.id}-acquisition-finish`, target: "finish" as const, from: acquisition, to: finish }];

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
  animation: route-flow 1s linear infinite;
}
</style>
