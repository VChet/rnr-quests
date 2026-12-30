<template>
  <div class="inline">
    <button
      v-if="syncStatus === 'guest'"
      type="button"
      title="Включение синхронизации"
      @click="askForAuth('signIn')"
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
      <button type="button" title="Отключение синхронизации" @click="askForAuth('signOut')">
        <icon-brand-discord /> Выход
      </button>
    </template>
    <confirm-dialog
      ref="dialogElement"
      :title="authTitle"
      :message="authMessage"
      :confirm-text
      @confirm="confirmAuth"
    />
    <confirm-dialog
      ref="conflictDialogElement"
      title="Данные разошлись"
      :message="conflictMessage"
      confirm-text="Использовать локальную версию"
      cancel-text="Использовать версию из облака"
      @cancel="resolveSyncConflict('cloud')"
      @confirm="resolveSyncConflict('local')"
    />
  </div>
</template>
<script setup lang="ts">
import { computed, onMounted, ref, useTemplateRef, watch } from "vue";
import {
  IconBrandDiscord,
  IconCloudCancel,
  IconCloudCheck,
  IconCloudDownload,
  IconCloudUpload
} from "@tabler/icons-vue";
import { toast } from "vue-sonner";
import { signInWithDiscord, signOut } from "@/services/auth";
import { startStoreSync, syncError, syncStatus } from "@/services/sync";
import type { SyncConflict } from "@/helpers/sync";
import Badge from "@/components/badge.vue";
import ConfirmDialog from "@/components/confirm-dialog.vue";

// Auth
type AuthAction = "signIn" | "signOut";

const authDialogRef = useTemplateRef("dialogElement");
const pendingAction = ref<AuthAction>();
function askForAuth(action: AuthAction): void {
  pendingAction.value = action;
  authDialogRef.value?.open();
}
async function confirmAuth(): Promise<void> {
  authDialogRef.value?.close();
  if (pendingAction.value === "signIn") await signInWithDiscord();
  else if (pendingAction.value === "signOut") await signOut();
}
const authTitle = computed(() => pendingAction.value === "signIn" ? "Включить синхронизацию?" : "Отключить синхронизацию?");
const authMessage = computed(() => pendingAction.value === "signIn" ?
  "Войдите через Discord, чтобы сохранять игровой прогресс и загружать его на разных устройствах." :
  "Ваш прогресс останется на этом устройстве, но перестанет обновляться на других."
);
const confirmText = computed(() => pendingAction.value === "signIn" ? "Продолжить" : "Отключить");

// Sync conflict
type ConflictResolution = "local" | "cloud";

const conflictDialogRef = useTemplateRef("conflictDialogElement");
const conflictMessage = ref<string>("");
const pendingConflict = ref<SyncConflict>();
const pendingConflictResolution = ref<((resolution: ConflictResolution) => void)>();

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
onMounted(() => startStoreSync(askForSyncConflict));

function resolveSyncConflict(resolution: ConflictResolution): void {
  conflictDialogRef.value?.close();
  pendingConflictResolution.value?.(resolution);
  pendingConflictResolution.value = undefined;
  pendingConflict.value = undefined;
}

function showSyncError(): void {
  if (!syncError.value) return;
  toast.error(`Ошибка синхронизации: ${syncError.value}`);
}
watch(syncError, showSyncError);
</script>
