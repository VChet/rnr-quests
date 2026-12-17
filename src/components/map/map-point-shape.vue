<template>
  <circle
    v-if="marker.type === 'acquisition'"
    class="shape"
    :class="{ selection: marker.id === selectedPoint }"
    :r="MARKER_HALF_SIZE"
  />
  <rect
    v-else-if="marker.type === 'start'"
    class="shape"
    :class="{ selection: marker.id === selectedPoint }"
    :x="-MARKER_HALF_SIZE"
    :y="-MARKER_HALF_SIZE"
    :width="MARKER_SIZE"
    :height="MARKER_SIZE"
    rx="1"
  />
  <polygon
    v-else-if="marker.type === 'union'"
    class="shape"
    :class="{ selection: marker.id === selectedPoint }"
    :points="MARKER_UNION_POINTS"
  />
  <path
    v-else
    class="shape"
    :class="{ selection: marker.id === selectedPoint }"
    :d="MARKER_TRIANGLE_PATH"
  />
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
