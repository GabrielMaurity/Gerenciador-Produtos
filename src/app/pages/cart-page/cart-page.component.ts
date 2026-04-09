import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './cart-page.component.html',
  styleUrl: './cart-page.component.css',
})
export class CartPageComponent {
  readonly cart = inject(CartService);
  private readonly router = inject(Router);

  readonly items = this.cart.items;
  readonly totalPrice = this.cart.totalPrice;

  goCheckout(): void {
    void this.router.navigate(['/checkout']);
  }
}
