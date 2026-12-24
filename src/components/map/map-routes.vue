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

  <g v-for="route in routes" :key="route.id" :transform="`translate(${route.to.x} ${route.to.y})`">
    <map-point-shape :type="route.target" :coords="route.to" :class="[route.target]" />
  </g>
</template>
<script setup lang="ts">
import { computed } from "vue";
import type { Quest } from "@/types";
import type { Coordinates, MapRoute } from "@/types/map";
import MapPointShape from "./map-point-shape.vue";

interface Props {
  quest: Quest
  offer: Coordinates
}
const props = defineProps<Props>();

function isSamePoint(a: Coordinates, b: Coordinates): boolean {
  return a.x === b.x && a.y === b.y;
}

const routes = computed<MapRoute[]>(() => {
  const { id, locations } = props.quest;

  const pickup = locations.pickup.find(({ mapPoint }) => mapPoint)?.mapPoint;
  const finish = locations.finish.find(({ mapPoint }) => mapPoint)?.mapPoint;
  if (!finish) return [];

  const candidates: MapRoute[] = pickup ?
    [
      { id: `${id}-offer-pickup`, target: "pickup", from: props.offer, to: pickup },
      { id: `${id}-pickup-finish`, target: "finish", from: pickup, to: finish }
    ] :
    [{ id: `${id}-offer-finish`, target: "finish", from: props.offer, to: finish }];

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
  @media (prefers-reduced-motion: reduce) { animation: none; }
}
</style>
