<script setup lang="ts">
import ConfirmDialog from '@/components/ConfirmDialog.vue';
import ToastList from '@/components/ToastList.vue';
</script>

<template>
  <h1>Meal Planner</h1>
  <nav>
    <RouterLink to="/">Plan semanal</RouterLink> |
    <RouterLink to="/favoritos">Favoritos</RouterLink>
  </nav>
  <RouterView />
  <ConfirmDialog />
  <ToastList />
</template>
