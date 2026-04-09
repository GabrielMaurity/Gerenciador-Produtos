import { Component, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { CartService } from '../services/cart.service';
import { ThemeToggleComponent } from './theme-toggle.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, ThemeToggleComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  private readonly cart = inject(CartService);
  private readonly router = inject(Router);

  readonly totalItems = this.cart.totalItems;

  /** Atualizado em cada navegação para estilos ativos (Router.url não é signal). */
  private readonly currentUrl = signal(this.router.url);

  constructor() {
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe(() => this.currentUrl.set(this.router.url));
  }

  navTextClass(path: string): string {
    const active = this.pathActive(path);
    return active
      ? 'text-sm transition-colors text-gray-800 dark:text-gray-100'
      : 'text-sm transition-colors text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-100';
  }

  cartLinkClass(): string {
    const active = this.pathActive('/cart');
    return active
      ? 'flex items-center gap-2 px-4 py-2 rounded-lg transition-colors bg-gray-800 dark:bg-gray-100 text-white dark:text-gray-900'
      : 'flex items-center gap-2 px-4 py-2 rounded-lg transition-colors bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700';
  }

  private pathActive(path: string): boolean {
    const u = this.currentUrl();
    if (path === '/') {
      return u === '' || u === '/';
    }
    return u === path || u.startsWith(path + '/');
  }
}
