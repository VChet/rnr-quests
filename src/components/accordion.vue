<template>
  <details class="accordion" :class="{ arrow }" :open @toggle="handleToggle">
    <summary>
      <slot name="summary" />
      <icon-chevron-down v-if="arrow" class="accordion-icon" />
    </summary>

    <slot />
  </details>
</template>
<script setup lang="ts">
import type { VNodeChild } from "vue";
import { IconChevronDown } from "@tabler/icons-vue";

interface Props {
  open?: boolean
  arrow?: boolean
}
interface Emits {
  toggle: [state: boolean]
}
interface Slots {
  summary?: () => VNodeChild
  default?: () => VNodeChild
}
const props = withDefaults(defineProps<Props>(), { open: false, arrow: false });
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
    position: relative;
    padding: 0.75rem;
    .accordion-icon {
      position: absolute;
      top: 50%;
      right: 0;
      color: var(--bg-muted);
      transform: translate(-50%, -50%);
      transition: transform 200ms;
    }
  }
  &.arrow summary {
    padding-right: 2rem;
  }
  &[open] {
    &::details-content {
      border-top: 0.125rem solid var(--border);
    }
    .accordion-icon {
      transform: translate(-50%, -50%) rotate(180deg);
    }
  }
}
</style>
