import { Component, inject, signal } from '@angular/core';
import type { ContactFormData } from '../../models/product.model';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-contact-page',
  standalone: true,
  templateUrl: './contact-page.component.html',
  styleUrl: './contact-page.component.css',
})
export class ContactPageComponent {
  private readonly toast = inject(ToastService);

  readonly formData = signal<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  patch<K extends keyof ContactFormData>(key: K, value: ContactFormData[K]): void {
    this.formData.update((f) => ({ ...f, [key]: value }));
  }

  onSubmit(event: Event): void {
    event.preventDefault();
    this.toast.success('Mensagem enviada com sucesso! Retornaremos em breve.');
    this.formData.set({ name: '', email: '', subject: '', message: '' });
  }
}
