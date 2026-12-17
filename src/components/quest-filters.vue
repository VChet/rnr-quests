<template>
  <div class="quest-filters">
    <label>
      <input v-model="settings.showBgPlus" type="checkbox">
      Отображать задания <b style="color: var(--purple);">BGPlus</b>
    </label>
    <label>
      <input v-model="settings.showCompleted" type="checkbox">
      Отображать <b style="color: var(--green);">выполненные</b> задания
    </label>
    <label>
      <input v-model="settings.showBlocked" type="checkbox">
      Отображать <b style="color: var(--red);">заблокированные</b> задания
    </label>
  </div>
</template>
<script setup lang="ts">
import { usePlayerStore } from "@/stores/player";

const { settings } = usePlayerStore();
</script>
<style>
.quest-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}
</style>
