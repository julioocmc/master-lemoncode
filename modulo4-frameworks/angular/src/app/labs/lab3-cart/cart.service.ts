import { Injectable } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';
import { CartItem } from './cart-item';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly _items$ = new BehaviorSubject<CartItem[]>([]);

  readonly items$ = this._items$.asObservable();

  readonly totalCount$ = this.items$.pipe(
    map((items) => items.reduce((total, item) => total + item.quantity, 0)),
  );

  readonly totalPrice$ = this.items$.pipe(
    map((items) => items.reduce((total, item) => total + item.price * item.quantity, 0)),
  );

  addItem(item: CartItem): void {
    const items = this._items$.value;
    const exists = items.some((i) => i.id === item.id);

    this._items$.next(
      exists
        ? items.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i))
        : [...items, item],
    );
  }

  removeItem(id: string): void {
    this._items$.next(this._items$.value.filter((item) => item.id !== id));
  }

  clear(): void {
    this._items$.next([]);
  }
}
