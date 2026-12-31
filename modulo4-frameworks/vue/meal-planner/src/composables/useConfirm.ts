import { ref } from 'vue';

export const question = ref('');
let resolve: (ok: boolean) => void = () => {};

export function askConfirm(text: string) {
  question.value = text;
  return new Promise<boolean>((r) => (resolve = r));
}

export function answer(ok: boolean) {
  question.value = '';
  resolve(ok);
}
