<template>
  <details class="accordion" :open="isGroupOpen(id)" @toggle="handleToggle">
    <summary>
      <slot name="summary" />
    </summary>

    <slot />
  </details>
</template>
<script setup lang="ts">
import type { VNodeChild } from "vue";
import { usePlayerStore } from "@/stores/player";

interface Props {
  id: string
}
interface Slots {
  summary?: () => VNodeChild
  default?: () => VNodeChild
}
const props = defineProps<Props>();
defineSlots<Slots>();

const { isGroupOpen, setGroupState } = usePlayerStore();
function handleToggle(event: Event): void {
  const details = event.currentTarget as HTMLDetailsElement;
  setGroupState(props.id, details.open);
}
</script>
<style>
.accordion {
  summary {
    padding: 0.75rem;
  }
  &[open]::details-content {
    border-top: 0.125rem solid var(--border);
  }
}
</style>
