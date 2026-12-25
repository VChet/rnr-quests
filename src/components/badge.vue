<template>
  <span class="inline badge" :class="type">
    <slot />
  </span>
</template>
<script setup lang="ts">
import type { VNodeChild } from "vue";

interface Props {
  type?: "danger" | "warning" | "success" | "highlight" | "info"
}
interface Slots {
  default?: () => VNodeChild
}
defineProps<Props>();
defineSlots<Slots>();
</script>
<style>
.badge {
  padding: 0.25rem 0.5rem;
  font-weight: bold;
  background: color-mix(in srgb, currentcolor 20%, transparent);
  border-radius: 50rem;
  &.danger {
    color: var(--red);
  }
  &.warning {
    color: var(--orange);
  }
  &.success {
    color: var(--green);
  }
  &.highlight {
    color: var(--purple);
  }
  &.info {
    color: var(--cyan);
  }
}
</style>
