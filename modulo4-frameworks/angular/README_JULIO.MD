# Módulo 4 - Angular: laboratorio de RxJS

Aplicación con tres ejercicios sobre programación reactiva: un buscador con autocompletado, una comparativa de operadores de RxJS y un carrito de compras. Cada lab tiene su propia ruta y se accede desde el menú superior.

## Cómo ejecutarlo

```bash
npm install
npm start
```

Después, abrir `http://localhost:4200`.

Para los tests:

```bash
npm test
```

## Qué hace

### Lab 1: Búsqueda predictiva (`/lab1`)

- Busca repositorios de GitHub mientras escribes, sin botón.
- Solo busca a partir de 3 caracteres.
- Espera 300 ms desde la última pulsación y no repite la búsqueda si el texto no ha cambiado.
- Si llega una búsqueda nueva, cancela la petición anterior.
- Muestra un loader mientras carga. Si no hay resultados o la petición falla, sale "Sin resultados".

### Lab 2: Matriz de concurrencia (`/lab2`)

Cuatro botones que lanzan tareas simuladas de 2 segundos, con un registro de lo que pasa en cada una.

| Operador     | Al pulsar varias veces seguidas                    |
| ------------ | -------------------------------------------------- |
| `concatMap`  | Las tareas se encolan y se ejecutan una tras otra  |
| `mergeMap`   | Todas se ejecutan en paralelo                      |
| `switchMap`  | Cada clic cancela la tarea anterior                |
| `exhaustMap` | Se ignoran los clics mientras hay una tarea activa |

### Lab 3: Carrito de compras (`/lab3`)

- Permite añadir productos, quitarlos y vaciar el carrito.
- Muestra el número de artículos y el precio total.
- El carrito se conserva al cambiar de lab.

## Dónde está cada cosa

Todo cuelga de `src/app`:

- `app.routes.ts`: las rutas, con carga diferida de cada lab.
- `labs/lab1-typeahead`: el buscador y su flujo de búsqueda.
- `labs/lab2-concurrency`: los cuatro flujos y el registro.
- `labs/lab3-cart/cart.service.ts`: el estado del carrito.
- `labs/lab3-cart/lab3-cart.ts`: la vista del carrito y los productos de ejemplo.

## Decisiones

**El filtro va después del debounce.** Así, si se borra texto rápidamente, no se lanza una búsqueda con un texto que ya no está en el input.

**El `catchError` va dentro del `switchMap`.** De esta forma un error afecta solo a esa petición y el buscador sigue funcionando.

**El estado del carrito es privado.** El servicio usa un `BehaviorSubject` y hacia fuera solo expone observables. Los cambios se hacen con `addItem`, `removeItem` y `clear`.

**Sin suscripciones huérfanas.** Las vistas usan el pipe `async`, y las suscripciones manuales del lab 2 se cierran con `takeUntilDestroyed`.
