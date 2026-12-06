<template>
  <details class="accordion">
    <summary>
      <slot name="summary" />
    </summary>

    <slot />
  </details>
</template>
<script setup lang="ts">
import type { VNodeChild } from "vue";

interface Slots {
  summary?: () => VNodeChild
  default?: () => VNodeChild
}
defineSlots<Slots>();
</script>
<style>
.accordion {
  summary {
    padding: 0.75rem;
    h2 {
      margin: 0;
    }
  }
  &[open]::details-content {
    border-top: 1px solid var(--base-dimmed);
  }
}
</style>
