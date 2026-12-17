<template>
  <circle v-if="marker.type === 'acquisition'" class="shape" :r="MARKER_HALF_SIZE" />
  <rect
    v-else-if="marker.type === 'start'"
    class="shape"
    :x="-MARKER_HALF_SIZE"
    :y="-MARKER_HALF_SIZE"
    :width="MARKER_SIZE"
    :height="MARKER_SIZE"
    rx="1"
  />
  <polygon v-else-if="marker.type === 'union'" class="shape" :points="MARKER_UNION_POINTS" />
  <path v-else class="shape" :d="MARKER_TRIANGLE_PATH" />
</template>
<script setup lang="ts">
import { MARKER_HALF_SIZE, MARKER_SIZE, MARKER_TRIANGLE_PATH, MARKER_UNION_POINTS } from "@/constants/map";
import type { MapMarker } from "@/types/map";

interface Props {
  marker: MapMarker
  selectedPoint: MapMarker["id"] | null
}
defineProps<Props>();
</script>
