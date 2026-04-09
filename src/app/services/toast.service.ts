import { Injectable, signal } from '@angular/core';

export interface ToastState {
  message: string;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private readonly _state = signal<ToastState | null>(null);
  /** Estado atual do toast (somente leitura). */
  readonly state = this._state.asReadonly();

  success(message: string, durationMs = 3500): void {
    this._state.set({ message });
    window.setTimeout(() => this._state.set(null), durationMs);
  }

  dismiss(): void {
    this._state.set(null);
  }
}
