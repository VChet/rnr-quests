<template>
  <details class="accordion" :open @toggle="handleToggle">
    <summary>
      <slot name="summary" />
    </summary>

    <slot />
  </details>
</template>
<script setup lang="ts">
import type { VNodeChild } from "vue";

interface Props {
  open?: boolean
}
interface Emits {
  toggle: [state: boolean]
}
interface Slots {
  summary?: () => VNodeChild
  default?: () => VNodeChild
}
const props = withDefaults(defineProps<Props>(), { open: false });
const emit = defineEmits<Emits>();
defineSlots<Slots>();

function handleToggle(event: Event): void {
  const details = event.currentTarget as HTMLDetailsElement;
  emit("toggle", details.open);
}
</script>
<style>
.accordion {
  background-color: var(--surface);
  border: 0.125rem solid var(--border);
  border-radius: var(--radius);
  summary {
    padding: 0.75rem;
  }
  &[open]::details-content {
    border-top: 0.125rem solid var(--border);
  }
}
</style>
