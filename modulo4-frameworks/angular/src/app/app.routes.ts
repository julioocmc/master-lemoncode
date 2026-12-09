import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'lab1' },
  {
    path: 'lab1',
    title: 'Lab 1 - Typeahead',
    loadComponent: () =>
      import('./labs/lab1-typeahead/lab1-typeahead').then((m) => m.Lab1Typeahead),
  },
  {
    path: 'lab2',
    title: 'Lab 2 - Concurrencia',
    loadComponent: () =>
      import('./labs/lab2-concurrency/lab2-concurrency').then((m) => m.Lab2Concurrency),
  },
  {
    path: 'lab3',
    title: 'Lab 3 - Carrito',
    loadComponent: () => import('./labs/lab3-cart/lab3-cart').then((m) => m.Lab3Cart),
  },
];
