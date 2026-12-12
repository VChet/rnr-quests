<template>
  <teleport to="body">
    <dialog ref="dialogElement">
      <h2>{{ title }}</h2>
      <div>
        {{ message }}
      </div>
      <footer>
        <button type="button" @click="close">
          Отмена
        </button>
        <button type="button" @click="emit('confirm')">
          {{ confirmText }}
        </button>
      </footer>
    </dialog>
  </teleport>
</template>
<script setup lang="ts">
import { useTemplateRef } from "vue";

interface Props {
  title?: string
  message?: string
  confirmText?: string
}
interface Emits {
  confirm: []
}
defineProps<Props>();
const emit = defineEmits<Emits>();

const dialogRef = useTemplateRef("dialogElement");
function open() {
  dialogRef.value?.showModal();
}
function close() {
  dialogRef.value?.close();
}

defineExpose({ open, close });
</script>
