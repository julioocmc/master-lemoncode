import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { CartItem } from './cart-item';
import { CartService } from './cart.service';

type Product = Omit<CartItem, 'quantity'>;

@Component({
  selector: 'app-lab3-cart',
  imports: [AsyncPipe, CurrencyPipe],
  templateUrl: './lab3-cart.html',
  styleUrl: './lab3-cart.css',
})
export class Lab3Cart {
  readonly cart = inject(CartService);

  readonly products: Product[] = [
    { id: '1', name: 'Teclado', price: 45 },
    { id: '2', name: 'Ratón', price: 20 },
    { id: '3', name: 'Monitor', price: 180 },
  ];

  add(product: Product): void {
    this.cart.addItem({ ...product, quantity: 1 });
  }
}
