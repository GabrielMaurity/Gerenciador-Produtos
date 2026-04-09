import { Component, input, output } from '@angular/core';
import type { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css',
})
export class ProductListComponent {
  readonly products = input.required<Product[]>();
  readonly edit = output<Product>();
  readonly deleteId = output<string>();
}
