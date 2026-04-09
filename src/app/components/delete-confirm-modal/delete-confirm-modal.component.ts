import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-delete-confirm-modal',
  standalone: true,
  templateUrl: './delete-confirm-modal.component.html',
  styleUrl: './delete-confirm-modal.component.css',
})
export class DeleteConfirmModalComponent {
  readonly isOpen = input(false);
  readonly productName = input('');
  readonly confirmed = output<void>();
  readonly cancelled = output<void>();
}
