<template>
  <component
    :is="button ? 'button' : 'span'"
    :type="button ? 'button' : undefined"
    class="inline badge"
    :class="type"
  >
    <slot />
  </component>
</template>
<script setup lang="ts">
import type { VNodeChild } from "vue";

interface Props {
  type?: "danger" | "warning" | "success" | "highlight" | "info"
  button?: boolean
}
interface Slots {
  default?: () => VNodeChild
}
withDefaults(defineProps<Props>(), { button: false });
defineSlots<Slots>();
</script>
<style>
.badge {
  padding: 0.25rem 0.5rem;
  font-weight: bold;
  background: color-mix(in srgb, currentcolor 20%, transparent);
  border-color: color-mix(in srgb, currentcolor 20%, transparent);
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
