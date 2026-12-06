<template>
  <header class="container main-header">
    <span>Данные из <a href="https://www.rnr-wiki.ru/index.php?title=Побочные_задания_(Дальнобойщики_3)">rnr-wiki.ru</a></span>
  </header>
  <router-view v-slot="{ Component }">
    <keep-alive>
      <component :is="Component" />
    </keep-alive>
  </router-view>
</template>
<style>
.main-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-block: 0.5rem;
  border-bottom: 1px solid var(--base-dimmed);
}
</style>
