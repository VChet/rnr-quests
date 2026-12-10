<template>
  <span class="badge" :class="type">
    <slot />
  </span>
</template>
<script setup lang="ts">
interface Props {
  type?: "danger" | "warning" | "success" | "info"
}
defineProps<Props>();
</script>
<style>
.badge {
  display: inline-flex;
  gap: 0.25rem;
  align-items: center;
  padding: 0.25rem 0.5rem;
  font-weight: bold;
  background: color-mix(in srgb, currentcolor 20%, transparent);
  border-radius: 50rem;
  &.danger {
    color: var(--red);
  }
  &.warning {
    color: var(--amber);
  }
  &.success {
    color: var(--green);
  }
  &.info {
    color: var(--cyan);
  }
}
</style>
