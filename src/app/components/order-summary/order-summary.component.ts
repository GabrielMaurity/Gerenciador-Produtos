import { Component, input } from '@angular/core';
import type { CartItem } from '../../models/product.model';

@Component({
  selector: 'app-order-summary',
  standalone: true,
  templateUrl: './order-summary.component.html',
  styleUrl: './order-summary.component.css',
})
export class OrderSummaryComponent {
  readonly items = input.required<CartItem[]>();
  readonly totalPrice = input.required<number>();
  readonly compact = input(false);
}
