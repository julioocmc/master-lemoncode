<script setup lang="ts">
import { ref } from 'vue';
import DayCard from '@/components/DayCard.vue';
import MealForm from '@/components/MealForm.vue';
import { askConfirm } from '@/composables/useConfirm';
import { useMealsStore } from '@/stores/meals';
import { DAYS, MEAL_TYPES } from '@/types/meal';

const store = useMealsStore();
const filter = ref('Todas');

async function clearWeek() {
  if (await askConfirm('¿Vaciar todo el plan semanal?')) store.clearPlan();
}
</script>

<template>
  <MealForm />

  <label>Mostrar: </label>
  <select v-model="filter">
    <option>Todas</option>
    <option v-for="t in MEAL_TYPES" :key="t">{{ t }}</option>
  </select>
  <button @click="clearWeek">Limpiar semana</button>

  <div class="week">
    <DayCard v-for="d in DAYS" :key="d" :day="d" :filter="filter" />
  </div>
</template>
