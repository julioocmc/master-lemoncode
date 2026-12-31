import { ref } from 'vue';
import { defineStore } from 'pinia';
import type { Meal } from '@/types/meal';
import { showToast } from '@/composables/useToast';

export const useMealsStore = defineStore(
  'meals',
  () => {
    const meals = ref<Meal[]>([]);
    const favorites = ref<string[]>([]);

    function addMeal(meal: Omit<Meal, 'id'>) {
      meals.value.push({ ...meal, id: crypto.randomUUID() });
      showToast(`"${meal.name}" añadido al ${meal.day}`);
    }

    function updateMeal(id: string, changes: Omit<Meal, 'id'>) {
      const meal = meals.value.find((m) => m.id === id);
      if (meal) Object.assign(meal, changes);
      showToast(`"${changes.name}" actualizado`, 'info');
    }

    function removeMeal(id: string) {
      meals.value = meals.value.filter((m) => m.id !== id);
      showToast('Plato eliminado', 'danger');
    }

    function toggleFavorite(name: string) {
      favorites.value = favorites.value.includes(name)
        ? favorites.value.filter((f) => f !== name)
        : [...favorites.value, name];
      showToast(
        favorites.value.includes(name)
          ? `★ "${name}" en favoritos`
          : `"${name}" quitado de favoritos`,
        'info',
      );
    }

    function clearPlan() {
      meals.value = [];
      showToast('Plan semanal vaciado', 'danger');
    }

    return {
      meals,
      favorites,
      addMeal,
      updateMeal,
      removeMeal,
      toggleFavorite,
      clearPlan,
    };
  },
  { persist: true },
);
