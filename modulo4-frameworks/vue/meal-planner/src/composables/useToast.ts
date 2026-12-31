import { ref } from 'vue';

export type ToastKind = 'success' | 'danger' | 'info';

export const toasts = ref<{ id: number; text: string; kind: ToastKind }[]>([]);
let nextId = 0;

export function showToast(text: string, kind: ToastKind = 'success') {
  const id = nextId++;
  toasts.value.push({ id, text, kind });
  setTimeout(
    () => (toasts.value = toasts.value.filter((t) => t.id !== id)),
    2500,
  );
}
