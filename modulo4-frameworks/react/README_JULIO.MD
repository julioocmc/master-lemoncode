# Módulo 4 - React: buscador de personajes de Rick y Morty

Partí de la app de clase (`05b-architecture/04-api`) y le añadí un buscador por nombre en el listado, con paginación y con la búsqueda guardada en la URL.

## Cómo ejecutarlo

```bash
pnpm install
pnpm start
```

Usuario: `admin` / `test`.

## Qué hace

- El listado se puede filtrar escribiendo en un input. No hay botón, la búsqueda se lanza sola.
- No se hace una petición por letra: se espera 500 ms desde que se deja de escribir.
- Si no hay resultados sale el mensaje "No se han encontrado personajes".
- Hay botones de anterior y siguiente para paginar. Si cambias el texto de búsqueda, vuelve a la página 1.
- Todo vive en la URL (`/characters?name=smith&page=2`), así que se puede recargar la página o compartir el enlace y se ve lo mismo.
- Al entrar en un personaje y pulsar "Volver al listado", se vuelve al mismo listado con la misma búsqueda y página.

## Dónde está cada cosa

- `common/hooks/use-debounce.hook.ts`: el hook `useDebounce`. Es genérico y no sabe nada de personajes.
- `pods/character-list/api`: `getCharacterPage` recibe el nombre y la página y los manda como `?name=` y `?page=`.
- `pods/character-list/character-list.container.tsx`: guarda los datos, aplica el debounce y hace la petición.
- `pods/character-list/components`: el input (`CharacterSearch`) y los botones de página (`CharacterPagination`). Solo pintan, no hacen peticiones.
- `pods/character-list/character-list.mapper.ts`: lleva `info.pages` del api model al view model como `totalPages`.
- `scenes/character-list.scene.tsx`: lee y escribe `name` y `page` en la URL con `useSearchParams` y se los pasa al pod por props.
- `core/search`: un contexto pequeño que guarda la última query del listado.

## Decisiones

**El efecto depende del valor con debounce.** La petición se lanza cuando cambia `debouncedName`, no el texto que escribe el usuario. Si dependiera del texto, se haría una petición por cada letra y el debounce no serviría de nada. Además cancelo las respuestas viejas con un flag dentro del efecto, para que una respuesta lenta no pise a una más nueva.

**El input no se desmonta mientras carga.** Al principio el spinner sustituía a todo el componente, y eso hacía perder el foco del input en cada búsqueda. Ahora el input siempre está en pantalla y solo la zona de resultados muestra el spinner, el error o el listado.

**La búsqueda guardada: primero contexto, luego URL.** Al principio guardé el texto en un contexto por encima del listado y del detalle, para que no se perdiera al desmontarse el listado. Funcionaba, pero cuando añadí la URL como punto opcional el contexto ya no hacía falta para eso: la URL es la fuente de verdad.

**El contexto sigue existiendo, pero con otro papel.** El botón "Volver al listado" del detalle apuntaba a `/characters` sin parámetros, y se perdía la búsqueda. Por eso el contexto ahora solo guarda la última query del listado (`?name=smith&page=2`). La escena del detalle la lee y se la pasa al pod como `backTo`. Lo puse en `core` y no en un pod porque lo usan dos escenas distintas y ningún pod debería importar de otro.

**Los pods no saben nada de la URL ni del contexto.** Las escenas son las que leen la URL y el contexto, y pasan todo por props. Los containers solo reciben `name`, `page` y callbacks.

**Escribir usa `replace` y cambiar de página usa `push`.** Así el historial no se llena de una entrada por letra, pero el botón de atrás del navegador sí sirve para volver de una página a otra.

## Cosas que se podrían mejorar

- Si escribes en el buscador estando en la página 2 o más, sale una petición extra de la página 1 con el texto anterior antes de la del texto nuevo. Pasa una sola vez y el resultado final es correcto, pero no es perfecto.
- Si alguien pone una página que no existe en la URL (por ejemplo `?page=999`), sale el mensaje de error genérico.
