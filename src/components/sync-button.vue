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
      <badge v-else-if="syncStatus === 'syncing'" type="info" title="Синхронизация...">
        <icon-cloud-upload />
      </badge>
      <badge v-else-if="syncStatus === 'synced'" type="success" title="Успешная синхронизация">
        <icon-cloud-check />
      </badge>
      <badge v-else-if="syncStatus === 'error'" type="danger" button @click="showSyncError">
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
    <confirm-dialog
      ref="conflictDialogElement"
      title="Данные разошлись"
      :message="conflictMessage"
      confirm-text="Использовать локальную версию"
      cancel-text="Использовать версию из облака"
      @confirm="resolveSyncConflict('local')"
      @cancel="resolveSyncConflict('cloud')"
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
import { startStoreSync, syncError, syncStatus } from "@/services/sync";
import type { SyncConflict } from "@/helpers/sync";
import Badge from "@/components/badge.vue";
import ConfirmDialog from "@/components/confirm-dialog.vue";

const pendingConflict = ref<SyncConflict>();

onMounted(() => startStoreSync(askForSyncConflict));

type AuthAction = "signIn" | "signOut";
type ConflictResolution = "local" | "cloud";

const dialogRef = useTemplateRef("dialogElement");
const conflictDialogRef = useTemplateRef("conflictDialogElement");
const pendingAction = ref<AuthAction>();
const conflictMessage = ref("");
const pendingConflictResolution = ref<((resolution: ConflictResolution) => void)>();

const dialogTitle = computed(() => {
  return pendingAction.value === "signIn" ? "Включить синхронизацию?" : "Отключить синхронизацию?";
});
const dialogMessage = computed(() => {
  return pendingAction.value === "signIn" ?
    "Войдите через Discord, чтобы сохранять игровой прогресс и загружать его на разных устройствах." :
    "Ваш прогресс останется на этом устройстве, но перестанет обновляться на других.";
});
const confirmText = computed(() => pendingAction.value === "signIn" ? "Продолжить" : "Отключить");

function askForSyncConflict(conflict: SyncConflict): Promise<ConflictResolution> {
  pendingConflict.value = conflict;
  conflictMessage.value =
    `В облаке ${conflict.cloudCompletedQuests} пройденных заданий. ` +
    `Локально ${conflict.localCompletedQuests} пройденных заданий.`;

  return new Promise((resolve) => {
    pendingConflictResolution.value = resolve;
    conflictDialogRef.value?.open();
  });
}
function resolveSyncConflict(resolution: ConflictResolution): void {
  conflictDialogRef.value?.close();
  pendingConflictResolution.value?.(resolution);
  pendingConflictResolution.value = undefined;
  pendingConflict.value = undefined;
}

function askForConfirmation(action: AuthAction): void {
  pendingAction.value = action;
  dialogRef.value?.open();
}

async function confirm(): Promise<void> {
  dialogRef.value?.close();
  if (pendingAction.value === "signIn") await signInWithDiscord();
  else if (pendingAction.value === "signOut") await signOut();
}

function showSyncError(): void {
  window.alert(syncError.value); // eslint-disable-line no-alert
}
</script>
