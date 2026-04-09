import { Injectable, signal } from '@angular/core';
import type { Product, ProductDraft } from '../models/product.model';
import initialProducts from '../data/products.json';

const PRODUCTS_KEY = 'products';

@Injectable({ providedIn: 'root' })
export class ProductCatalogService {
  readonly products = signal<Product[]>([]);
  private initialized = false;

  /** Garante catálogo carregado do localStorage ou JSON inicial (espelha Products + Admin React). */
  initialize(): void {
    if (this.initialized) {
      return;
    }
    this.initialized = true;
    const stored = localStorage.getItem(PRODUCTS_KEY);
    if (stored) {
      this.products.set(JSON.parse(stored) as Product[]);
    } else {
      const list = initialProducts as Product[];
      this.products.set(list);
      localStorage.setItem(PRODUCTS_KEY, JSON.stringify(list));
    }
  }

  persist(products: Product[]): void {
    this.products.set(products);
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  }

  addProduct(data: ProductDraft): void {
    const next: Product = { ...data, id: Date.now().toString() };
    this.persist([...this.products(), next]);
  }

  updateProduct(id: string, data: ProductDraft): void {
    this.persist(
      this.products().map((p) => (p.id === id ? { ...data, id } : p))
    );
  }

  removeProduct(id: string): void {
    this.persist(this.products().filter((p) => p.id !== id));
  }
}
