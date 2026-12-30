<template>
  <teleport to="body">
    <dialog ref="dialogElement">
      <h2>{{ title }}</h2>
      <div v-if="message">
        {{ message }}
      </div>
      <footer>
        <button type="button" @click="cancel">
          {{ cancelText }}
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
  cancelText?: string
}
interface Emits {
  confirm: []
  cancel: []
}
withDefaults(defineProps<Props>(), {
  title: "Подтвердите действие",
  confirmText: "Ок",
  cancelText: "Отмена"
});
const emit = defineEmits<Emits>();

const dialogRef = useTemplateRef("dialogElement");
function open() {
  dialogRef.value?.showModal();
}
function close() {
  dialogRef.value?.close();
}
function cancel() {
  emit("cancel");
  close();
}

defineExpose({ open, close });
</script>
