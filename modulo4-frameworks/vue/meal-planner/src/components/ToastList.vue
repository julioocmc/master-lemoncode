<script setup lang="ts">
import { toasts } from '@/composables/useToast';
</script>

<template>
  <TransitionGroup name="toast" tag="div" class="toasts" aria-live="polite">
    <div v-for="t in toasts" :key="t.id" :class="['toast', t.kind]">
      {{ t.text }}
    </div>
  </TransitionGroup>
</template>

<style scoped>
.toasts {
  position: fixed;
  right: 1rem;
  bottom: 1rem;
  display: grid;
  gap: 0.5rem;
  z-index: 20;
}
.toast {
  padding: 0.8rem 1.2rem;
  border-radius: 8px;
  color: white;
  box-shadow: 0 4px 12px #0003;
}
.success {
  background: #2e7d32;
}
.danger {
  background: #c62828;
}
.info {
  background: #455a64;
}
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(100%);
}
</style>
