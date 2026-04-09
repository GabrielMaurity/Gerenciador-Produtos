import { afterNextRender, Component, inject, signal } from '@angular/core';
import { ThemeService } from '../services/theme.service';
@Component({
  selector: 'app-theme-toggle',
  standalone: true,
  templateUrl: './theme-toggle.component.html',
  styleUrl: './theme-toggle.component.css',
})
export class ThemeToggleComponent {
  private readonly themeService = inject(ThemeService);
  readonly ready = signal(false);
  constructor() {
    afterNextRender(() => this.ready.set(true));
  }
  readonly theme = this.themeService.theme;
  toggle(): void {
    this.themeService.toggle();
  }
}