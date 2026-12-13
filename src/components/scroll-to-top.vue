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
  position: fixed;
  right: max(1.25rem, env(safe-area-inset-right));
  bottom: calc(1.25rem + env(safe-area-inset-bottom));
  z-index: 10;
  display: grid;
  place-items: center;
  width: 3rem;
  height: 3rem;
  padding: 0;
  background-color: var(--surface);
  border-radius: 50%;
  transition: background-color 150ms, transform 150ms;
  &:active {
    transform: scale(0.94);
  }
}
@media (hover: hover) {
  .scroll-top:hover {
    background-color: var(--surface-raised);
    transform: translateY(-2px);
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
