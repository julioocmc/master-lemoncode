<script setup lang="ts">
import { ref } from 'vue';
import { useMealsStore } from '@/stores/meals';
import { DAYS, MEAL_TYPES, type Day, type MealType } from '@/types/meal';

const store = useMealsStore();
const day = ref<Day>('Lunes');
const type = ref<MealType>('Comida');
</script>

<template>
  <h2>Platos favoritos</h2>
  <p v-if="!store.favorites.length">Todavía no tienes favoritos.</p>
  <template v-else>
    <label>Añadir a: </label>
    <select v-model="day">
      <option v-for="d in DAYS" :key="d" :value="d">{{ d }}</option>
    </select>
    <select v-model="type">
      <option v-for="t in MEAL_TYPES" :key="t" :value="t">{{ t }}</option>
    </select>

    <ul>
      <li v-for="name in store.favorites" :key="name">
        {{ name }}
        <button @click="store.addMeal({ name, day, type })">
          Añadir al plan
        </button>
        <button @click="store.toggleFavorite(name)">Quitar</button>
      </li>
    </ul>
  </template>
</template>
