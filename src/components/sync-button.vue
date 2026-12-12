<template>
  <div class="inline">
    <button v-if="syncStatus === 'guest'" type="button" @click="signInWithDiscord">
      <icon-brand-discord />
      Синхронизировать прогресс
    </button>
    <template v-else>
      <button type="button" @click="signOut">
        <icon-brand-discord /> Выход
      </button>
      <badge v-if="syncStatus === 'loading'" type="info" title="Загрузка...">
        <icon-cloud-download />
      </badge>
      <badge v-else-if="syncStatus === 'syncing'" type="warning" title="Синхронизация...">
        <icon-cloud-upload />
      </badge>
      <badge v-else-if="syncStatus === 'synced'" type="success" title="Прогресс синхронизирован">
        <icon-cloud-check />
      </badge>
      <badge v-else-if="syncStatus === 'error'" type="danger" title="Ошибка синхронизации">
        <icon-cloud-cancel /> Ошибка
      </badge>
    </template>
  </div>
</template>
<script setup lang="ts">
import { onMounted } from "vue";
import {
  IconBrandDiscord,
  IconCloudCancel,
  IconCloudCheck,
  IconCloudDownload,
  IconCloudUpload
} from "@tabler/icons-vue";
import { signInWithDiscord, signOut } from "@/services/auth";
import { startStoreSync, syncStatus } from "@/services/sync";
import Badge from "@/components/badge.vue";

onMounted(startStoreSync);
</script>
