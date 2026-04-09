import { Component, effect, input, output, signal } from '@angular/core';
import type { Product, ProductDraft } from '../../models/product.model';

@Component({
  selector: 'app-product-form',
  standalone: true,
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.css',
})
export class ProductFormComponent {
  readonly title = input.required<string>();
  readonly initialData = input<Product | undefined>(undefined);

  readonly saved = output<ProductDraft>();
  readonly cancelled = output<void>();

  readonly name = signal('');
  readonly description = signal('');
  readonly price = signal(0);
  readonly category = signal('');

  constructor() {
    effect(() => {
      const d = this.initialData();
      if (d) {
        this.name.set(d.name);
        this.description.set(d.description);
        this.price.set(d.price);
        this.category.set(d.category);
      } else {
        this.name.set('');
        this.description.set('');
        this.price.set(0);
        this.category.set('');
      }
    });
  }

  onSubmit(event: Event): void {
    event.preventDefault();
    this.saved.emit({
      name: this.name(),
      description: this.description(),
      price: this.price(),
      category: this.category(),
    });
  }

  updatePriceFromInput(value: string): void {
    const n = parseFloat(value);
    this.price.set(Number.isFinite(n) ? n : 0);
  }

  cancel(): void {
    this.cancelled.emit();
  }
}
