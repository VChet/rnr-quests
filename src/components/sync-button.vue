<template>
  <div class="inline">
    <button
      v-if="syncStatus === 'guest'"
      type="button"
      title="Включение синхронизации"
      @click="askForConfirmation('signIn')"
    >
      <icon-brand-discord /> Вход
    </button>
    <template v-else>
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
      <button type="button" title="Отключение синхронизации" @click="askForConfirmation('signOut')">
        <icon-brand-discord /> Выход
      </button>
    </template>
    <confirm-dialog
      ref="dialogElement"
      :title="dialogTitle"
      :message="dialogMessage"
      :confirm-text
      @confirm="confirm"
    />
  </div>
</template>
<script setup lang="ts">
import { computed, onMounted, ref, useTemplateRef } from "vue";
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
import ConfirmDialog from "@/components/confirm-dialog.vue";

onMounted(startStoreSync);

type AuthAction = "signIn" | "signOut";

const dialogRef = useTemplateRef("dialogElement");
const pendingAction = ref<AuthAction>();

const dialogTitle = computed(() => {
  return pendingAction.value === "signIn" ? "Включить синхронизацию?" : "Отключить синхронизацию?";
});
const dialogMessage = computed(() => {
  return pendingAction.value === "signIn" ?
    "Войдите через Discord, чтобы сохранять игровой прогресс и загружать его на разных устройствах." :
    "Ваш прогресс останется на этом устройстве, но перестанет обновляться на других.";
});
const confirmText = computed(() => pendingAction.value === "signIn" ? "Продолжить" : "Отключить");

function askForConfirmation(action: AuthAction): void {
  pendingAction.value = action;
  dialogRef.value?.open();
}

async function confirm(): Promise<void> {
  dialogRef.value?.close();
  if (pendingAction.value === "signIn") await signInWithDiscord();
  else if (pendingAction.value === "signOut") await signOut();
}
</script>
