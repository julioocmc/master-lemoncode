<script setup lang="ts">
import { computed, ref } from 'vue';
import MealForm from '@/components/MealForm.vue';
import { askConfirm } from '@/composables/useConfirm';
import { useMealsStore } from '@/stores/meals';
import { MEAL_TYPES, type Day } from '@/types/meal';

const props = defineProps<{ day: Day; filter: string }>();
const store = useMealsStore();
const editingId = ref<string | null>(null);

const dayMeals = computed(() =>
  store.meals
    .filter(
      (m) =>
        m.day === props.day &&
        (props.filter === 'Todas' || m.type === props.filter),
    )
    .sort((a, b) => MEAL_TYPES.indexOf(a.type) - MEAL_TYPES.indexOf(b.type)),
);

async function remove(id: string, name: string) {
  if (await askConfirm(`¿Eliminar "${name}" del plan?`)) store.removeMeal(id);
}
</script>

<template>
  <section>
    <h2>{{ day }}</h2>
    <p v-if="!dayMeals.length">Sin platos</p>
    <ul v-else>
      <li v-for="meal in dayMeals" :key="meal.id">
        <template v-if="editingId === meal.id">
          <MealForm :meal="meal" @done="editingId = null" />
          <button @click="editingId = null">Cancelar</button>
        </template>
        <template v-else>
          <strong>{{ meal.type }}:</strong> {{ meal.name }}
          <button @click="store.toggleFavorite(meal.name)">
            {{
              store.favorites.includes(meal.name) ? '★ Favorito' : '☆ Favorito'
            }}
          </button>
          <button @click="editingId = meal.id">Editar</button>
          <button @click="remove(meal.id, meal.name)">Eliminar</button>
        </template>
      </li>
    </ul>
  </section>
</template>
