import { createRouter, createWebHistory } from 'vue-router';
import WeekView from '@/views/WeekView.vue';
import FavoritesView from '@/views/FavoritesView.vue';

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: WeekView },
    { path: '/favoritos', component: FavoritesView },
  ],
});
