<template>
  <header class="container main-header">
    <nav>
      <router-link to="/">
        <icon-home title="Вернуться на главную" />
      </router-link>
      <router-link to="/map">
        <icon-map title="Перейти на карту" />
      </router-link>
      <button type="button" class="icon" title="Смена цветовой темы" @click="isDark = !isDark">
        <component :is="isDark ? IconSun : IconMoon" />
      </button>
      <a href="https://t.me/rnr_quests" target="_blank" title="Группа проекта в Telegram">
        <icon-brand-telegram />
      </a>
      <a href="https://github.com/VChet/rnr-quests" target="_blank" title="Репозиторий с исходным кодом">
        <icon-brand-github />
      </a>
    </nav>
    <sync-button />
  </header>
  <router-view v-slot="{ Component }">
    <keep-alive>
      <component :is="Component" />
    </keep-alive>
  </router-view>
  <confirm-dialog
    ref="dialogElement"
    :title="options?.title"
    :message="options?.message"
    :confirm-text="options?.confirmText"
    @confirm="confirm"
  />
  <scroll-to-top />
  <footer class="container main-footer">
    <span>На основе <a href="https://www.rnr-wiki.ru/index.php?title=Побочные_задания_(Дальнобойщики_3)">rnr-wiki.ru</a></span>
    <nav aria-label="Правовая информация">
      <router-link to="/privacy">Конфиденциальность</router-link>
      <router-link to="/terms">Условия использования</router-link>
    </nav>
  </footer>
</template>
<script setup lang="ts">
import { provide, ref, useTemplateRef } from "vue";
import { useDark } from "@vueuse/core";
import { IconBrandGithub, IconBrandTelegram, IconHome, IconMap, IconMoon, IconSun } from "@tabler/icons-vue";
import { confirmKey, type ConfirmOptions } from "@/helpers/confirm";
import ConfirmDialog from "@/components/confirm-dialog.vue";
import ScrollToTop from "@/components/scroll-to-top.vue";
import SyncButton from "@/components/sync-button.vue";

const isDark = useDark({
  selector: "html",
  attribute: "data-theme",
  valueDark: "dark",
  valueLight: "light"
});

const dialogRef = useTemplateRef("dialogElement");
const options = ref<ConfirmOptions>();

function ask(optionsValue: ConfirmOptions): void {
  options.value = optionsValue;
  dialogRef.value?.open();
}
function confirm(): void {
  try {
    options.value?.action();
  } finally {
    dialogRef.value?.close();
  }
}
provide(confirmKey, { ask });
</script>
<style>
.main-header,
.main-footer {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  align-items: center;
  justify-content: space-between;
  padding-block: 0.5rem;
}
.main-header {
  border-bottom: 1px solid var(--border);
  nav {
    display: inline-flex;
    gap: 0.75rem;
    align-items: center;
  }
  svg {
    width: 1.5rem;
    height: 1.5rem;
  }
}
.main-footer {
  gap: 0.5rem 1rem;
  border-top: 1px solid var(--border);
  nav {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 1rem;
    justify-content: end;
  }
  @media (width <= 600px) {
    flex-direction: column;
    align-items: start;
    nav {
      justify-content: start;
    }
  }
}
</style>
