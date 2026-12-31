<script setup lang="ts">
import { answer, question } from '@/composables/useConfirm';
</script>

<template>
  <div v-if="question" class="overlay" @click.self="answer(false)">
    <div class="box" role="dialog" aria-modal="true">
      <p>{{ question }}</p>
      <button @click="answer(false)">Cancelar</button>
      <button class="danger" @click="answer(true)">Sí, borrar</button>
    </div>
  </div>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  display: grid;
  place-items: center;
  background: #0006;
  z-index: 10;
}
.box {
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  max-width: 320px;
}
button {
  margin: 0 0.3rem;
}
.danger {
  background: #c62828;
  border-color: #c62828;
  color: white;
}
</style>
