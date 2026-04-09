import { Injectable, computed, effect, signal } from '@angular/core';
import type { CartItem, Product } from '../models/product.model';

const CART_KEY = 'cart';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly _items = signal<CartItem[]>(this.readFromStorage());

  readonly items = this._items.asReadonly();

  readonly totalItems = computed(() =>
    this._items().reduce((total, item) => total + item.quantity, 0)
  );

  readonly totalPrice = computed(() =>
    this._items().reduce((total, item) => total + item.price * item.quantity, 0)
  );

  constructor() {
    effect(() => {
      localStorage.setItem(CART_KEY, JSON.stringify(this._items()));
    });
  }

  addToCart(product: Product): void {
    this._items.update((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  }

  removeFromCart(productId: string): void {
    this._items.update((prev) => prev.filter((item) => item.id !== productId));
  }

  updateQuantity(productId: string, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }
    this._items.update((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, quantity } : item))
    );
  }

  clearCart(): void {
    this._items.set([]);
  }

  private readFromStorage(): CartItem[] {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  }
}
