import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import type { Product } from '../../models/product.model';
import { CartService } from '../../services/cart.service';
import { ProductCatalogService } from '../../services/product-catalog.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-products-page',
  standalone: true,
  imports: [ProductCardComponent],
  templateUrl: './products-page.component.html',
  styleUrl: './products-page.component.css',
})
export class ProductsPageComponent implements OnInit {
  private readonly catalog = inject(ProductCatalogService);
  private readonly cart = inject(CartService);
  private readonly toast = inject(ToastService);

  readonly selectedCategory = signal<string>('all');

  readonly categories = computed(() => {
    const products = this.catalog.products();
    const unique = [...new Set(products.map((p) => p.category))];
    return ['all', ...unique];
  });

  readonly filteredProducts = computed(() => {
    const products = this.catalog.products();
    const cat = this.selectedCategory();
    if (cat === 'all') {
      return products;
    }
    return products.filter((p) => p.category === cat);
  });

  ngOnInit(): void {
    this.catalog.initialize();
  }

  setCategory(category: string): void {
    this.selectedCategory.set(category);
  }

  handleAddToCart(product: Product): void {
    this.cart.addToCart(product);
    this.toast.success(`${product.name} adicionado ao carrinho!`);
  }
}
