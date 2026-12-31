<script setup lang="ts">
import { ref } from 'vue';
import { useMealsStore } from '@/stores/meals';
import {
  DAYS,
  MEAL_TYPES,
  type Day,
  type Meal,
  type MealType,
} from '@/types/meal';

const props = defineProps<{ meal?: Meal }>();
const emit = defineEmits<{ done: [] }>();
const store = useMealsStore();

const name = ref(props.meal?.name ?? '');
const day = ref<Day>(props.meal?.day ?? 'Lunes');
const type = ref<MealType>(props.meal?.type ?? 'Comida');

function submit() {
  if (!name.value.trim()) return;

  const data = { name: name.value.trim(), day: day.value, type: type.value };

  if (props.meal) {
    store.updateMeal(props.meal.id, data);
  } else {
    store.addMeal(data);
    name.value = '';
    day.value = 'Lunes';
    type.value = 'Comida';
  }
  emit('done');
}
</script>

<template>
  <form @submit.prevent="submit">
    <input v-model="name" placeholder="Nombre del plato" />
    <select v-model="day">
      <option v-for="d in DAYS" :key="d" :value="d">{{ d }}</option>
    </select>
    <select v-model="type">
      <option v-for="t in MEAL_TYPES" :key="t" :value="t">{{ t }}</option>
    </select>
    <button type="submit">{{ meal ? 'Guardar' : 'Agregar' }}</button>
  </form>
</template>
