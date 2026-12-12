import type { InjectionKey } from "vue";

export interface ConfirmOptions {
  title: string
  message: string
  confirmText: string
  action: () => void
}

export interface ConfirmDialog {
  ask: (options: ConfirmOptions) => void
}

export const confirmKey: InjectionKey<ConfirmDialog> = Symbol("confirm");
