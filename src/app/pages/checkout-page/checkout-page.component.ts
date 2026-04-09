import { Component, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { OrderSummaryComponent } from '../../components/order-summary/order-summary.component';
import type { CheckoutFormData, PaymentMethod } from '../../models/product.model';
import { CartService } from '../../services/cart.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-checkout-page',
  standalone: true,
  imports: [OrderSummaryComponent],
  templateUrl: './checkout-page.component.html',
  styleUrl: './checkout-page.component.css',
})
export class CheckoutPageComponent implements OnInit {
  private readonly cart = inject(CartService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  readonly items = this.cart.items;
  readonly totalPrice = this.cart.totalPrice;

  readonly paymentMethod = signal<PaymentMethod>('credit');
  readonly formData = signal<CheckoutFormData>({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    pixKey: '',
  });

  ngOnInit(): void {
    if (this.cart.items().length === 0) {
      void this.router.navigate(['/cart']);
    }
  }

  setPayment(method: PaymentMethod): void {
    this.paymentMethod.set(method);
  }

  patchForm<K extends keyof CheckoutFormData>(key: K, value: CheckoutFormData[K]): void {
    this.formData.update((f) => ({ ...f, [key]: value }));
  }

  onSubmit(event: Event): void {
    event.preventDefault();
    this.toast.success('Pedido realizado com sucesso!');
    this.cart.clearCart();
    void this.router.navigate(['/']);
  }

  isCardPayment(): boolean {
    const m = this.paymentMethod();
    return m === 'credit' || m === 'debit';
  }
}
