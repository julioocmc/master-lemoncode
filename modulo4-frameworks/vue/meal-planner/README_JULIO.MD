# Módulo 4 - Vue: Meal Planner

Aplicación para planificar las comidas de una semana, hecha con Vue 3, TypeScript, Pinia, Vue Router y VitePlus.

## Cómo ejecutarlo

Requiere [VitePlus](https://viteplus.dev/guide/) instalado.

```bash
vp install
vp dev
```

Después, abrir la URL que aparece en la terminal (normalmente `http://localhost:5173`).

## Qué hace

- Añadir un plato indicando nombre, día y categoría (desayuno, comida o cena). El formulario se limpia al añadirlo.
- Ver la semana completa, con los platos de cada día ordenados por categoría.
- Editar y eliminar platos.
- Marcar platos como favoritos y añadirlos de nuevo al plan desde la vista **Favoritos**.
- Filtrar la semana por categoría.
- Limpiar todo el plan semanal.
- Confirmación antes de eliminar o limpiar, y avisos al añadir, editar, borrar o marcar favoritos.
- El plan y los favoritos se conservan al recargar la página.
- Diseño adaptable a móvil.

## Dónde está cada cosa

Todo cuelga de `src`:

- `types/meal.ts`: los días, las categorías y el tipo `Meal`.
- `stores/meals.ts`: el store de Pinia con los platos, los favoritos y sus acciones.
- `router/index.ts`: las rutas `/` y `/favoritos`.
- `views`: la vista semanal y la de favoritos.
- `components`: el formulario, la tarjeta de cada día, los avisos y la ventana de confirmación.
- `composables`: la lógica de los avisos (`useToast`) y de la confirmación (`useConfirm`).

## Decisiones

**Pinia para el estado global.** Los platos y favoritos se comparten entre las dos vistas, y `pinia-plugin-persistedstate` los guarda en `localStorage`.

**Un solo formulario.** `MealForm` sirve para añadir y para editar, según reciba o no un plato.

**Los favoritos guardan solo el nombre.** Así un plato se puede reutilizar cualquier día y categoría, y no se pierde al limpiar el plan.

**Avisos y confirmación propios.** Sustituyen a las ventanas del navegador sin añadir librerías de componentes.
