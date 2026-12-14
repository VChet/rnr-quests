<template>
  <transition name="fade">
    <button v-if="isActive" class="scroll-top" type="button" title="Наверх" @click="y = 0">
      <icon-arrow-up :size="22" />
    </button>
  </transition>
</template>
<script setup lang="ts">
import { computed } from "vue";
import { useWindowScroll } from "@vueuse/core";
import { IconArrowUp } from "@tabler/icons-vue";

const { y } = useWindowScroll({ behavior: "smooth" });
const isActive = computed<boolean>(() => y.value > 450);
</script>
<style>
.scroll-top {
  --size: 3rem;
  position: fixed;
  right: auto;
  bottom: calc(2rem + env(safe-area-inset-bottom));
  left: calc(50% - var(--size) / 2);
  z-index: 10;
  display: grid;
  place-items: center;
  width: var(--size);
  height: var(--size);
  padding: 0;
  background-color: var(--surface);
  border-radius: 50%;
  transition: background-color 150ms, transform 150ms;
  &:active {
    transform: scale(0.94);
  }
  &:hover {
    background-color: var(--surface-raised);
    transform: translateY(-0.125rem);
  }
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 180ms ease, transform 180ms ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(0.625rem);
}
</style>
