<template>
  <main class="container main-container credits-page">
    <h1>Источники и благодарности</h1>

    <p>Этот проект не появился бы без работы других поклонников Rig'n'Roll.</p>

    <h2>Wiki</h2>
    <ul>
      <li>
        <p>
          Основная информация о побочных заданиях игры собрана на основе материалов
          <a href="https://rnr-wiki.ru" target="_blank" rel="noopener noreferrer">
            <icon-brand-wikipedia /> RnR Wiki
          </a>.
        </p>
        <p>Авторы оригинальных материалов:</p>
        <ul>
          <li><b>Ouly</b> — оригинальная таблица заданий из игры.</li>
          <li><b>Stromberg</b> — задания из дополнения «Большие Гонки», восстановленные задания и прочие доработки.</li>
        </ul>
      </li>
    </ul>

    <h2>Игровые файлы</h2>
    <p>
      Благодарность
      <a href="https://github.com/aleko2144" target="_blank" rel="noopener noreferrer">
        <icon-brand-github /> aleko2144
      </a> за скрипты для шифрации и дешифрации XML-файлов.
    </p>
    <p>
      Благодарность
      <a href="https://github.com/JosueCA/RigNRoll-modding" target="_blank" rel="noopener noreferrer">
        <icon-brand-github /> JosueCA
      </a> за исследование и публикацию расшифрованных игровых файлов.
      Эти материалы позволили точнее идентифицировать задания.
    </p>
    <p>
      Благодарность участникам сообщества
      <a href="https://t.me/kotrchat" target="_blank" rel="noopener noreferrer">
        <icon-brand-telegram /> RignRoll | Hard Truck | King of the Road
      </a> за исследование игровых файлов и предоставленные материалы.
    </p>

    <h2>Видеопрохождение</h2>
    <p>
      Также использованы материалы канала
      <a href="https://www.youtube.com/playlist?list=PLSIPspxbleeE" target="_blank" rel="noopener noreferrer">
        <icon-brand-youtube /> WePlayAllGame
      </a>, которые помогли дополнить и проверить информацию о заданиях.
    </p>

    <h2>Работа над проектом</h2>
    <p>
      Помимо перечисленных источников, база данных постепенно дополняется результатами собственного прохождения и анализа игровых файлов.
      Исправляются неточности, восстанавливаются пропущенные связи и дополняются сведения, которых не хватает в доступных источниках.
    </p>

    <h2>Помощь</h2>
    <p>
      Исходный код проекта открыт:
      <a href="https://github.com/VChet/rnr-quests" target="_blank" rel="noopener noreferrer">
        <icon-brand-github /> RnR Quests
      </a>.
    </p>

    <ul>
      <li>
        <b>Нашли ошибку? Есть предложение?</b>
        Сообщите о них в
        <a href="https://t.me/rnr_quests" target="_blank" rel="noopener noreferrer">
          <icon-brand-telegram /> сообществе проекта
        </a>.
      </li>
      <li>
        <b>Хотите помочь с разработкой?</b>
        Поставьте ⭐
        <a href="https://github.com/VChet/rnr-quests" target="_blank" rel="noopener noreferrer">
          <icon-brand-github /> репозиторию
        </a> или отправьте Pull Request с исправлениями.
      </li>
    </ul>

    <hr>

    <p>
      RnR Quests — неофициальный фанатский проект, не связанный с разработчиками или издателями Rig'n'Roll.
    </p>
  </main>
</template>
<script setup lang="ts">
import { IconBrandGithub, IconBrandTelegram, IconBrandWikipedia, IconBrandYoutube } from "@tabler/icons-vue";

definePage({ name: "Источники" });
</script>
<style scoped>
.credits-page {
  gap: 0.5rem;
  line-height: 1.25;
  h2 {
    margin-block: 0.25rem;
    font-size: 1.25rem;
  }
  ul {
    display: grid;
    gap: 0.5rem;
    margin-block: 0.5rem;
  }
}
</style>
