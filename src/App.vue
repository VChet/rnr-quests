<template>
  <header class="container main-header">
    <div />
    <button type="button" class="icon" @click="isDark = !isDark">
      <component :is="isDark ? IconSun : IconMoon" />
    </button>
  </header>
  <router-view v-slot="{ Component }">
    <keep-alive>
      <component :is="Component" />
    </keep-alive>
  </router-view>
  <footer class="container main-footer">
    <span>Данные из <a href="https://www.rnr-wiki.ru/index.php?title=Побочные_задания_(Дальнобойщики_3)">rnr-wiki.ru</a></span>
  </footer>
</template>
<script setup lang="ts">
import { useDark } from "@vueuse/core";
import { IconMoon, IconSun } from "@tabler/icons-vue";

const isDark = useDark({
  selector: "html",
  attribute: "data-theme",
  valueDark: "dark",
  valueLight: "light"
});
</script>
<style>
.main-header,
.main-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-block: 0.5rem;
}
.main-header {
  border-bottom: 1px solid var(--border);
}
.main-footer {
  border-top: 1px solid var(--border);
}
</style>
