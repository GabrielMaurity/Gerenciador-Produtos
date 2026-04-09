import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/products-page/products-page.component').then((m) => m.ProductsPageComponent),
      },
      {
        path: 'cart',
        loadComponent: () =>
          import('./pages/cart-page/cart-page.component').then((m) => m.CartPageComponent),
      },
      {
        path: 'checkout',
        loadComponent: () =>
          import('./pages/checkout-page/checkout-page.component').then((m) => m.CheckoutPageComponent),
      },
      {
        path: 'admin',
        loadComponent: () =>
          import('./pages/admin-page/admin-page.component').then((m) => m.AdminPageComponent),
      },
      {
        path: 'contato',
        loadComponent: () =>
          import('./pages/contact-page/contact-page.component').then((m) => m.ContactPageComponent),
      },
    ],
  },
];
