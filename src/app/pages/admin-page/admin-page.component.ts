import { Component, inject, OnInit, signal } from '@angular/core';
import { DeleteConfirmModalComponent } from '../../components/delete-confirm-modal/delete-confirm-modal.component';
import { ProductFormComponent } from '../../components/product-form/product-form.component';
import { ProductListComponent } from '../../components/product-list/product-list.component';
import type { DeleteProductTarget, Product, ProductDraft } from '../../models/product.model';
import { ProductCatalogService } from '../../services/product-catalog.service';

@Component({
  selector: 'app-admin-page',
  standalone: true,
  imports: [ProductFormComponent, ProductListComponent, DeleteConfirmModalComponent],
  templateUrl: './admin-page.component.html',
  styleUrl: './admin-page.component.css',
})
export class AdminPageComponent implements OnInit {
  private readonly catalog = inject(ProductCatalogService);

  readonly products = this.catalog.products;

  readonly showForm = signal(false);
  readonly editingProduct = signal<Product | null>(null);
  readonly deleteTarget = signal<DeleteProductTarget | null>(null);

  ngOnInit(): void {
    this.catalog.initialize();
  }

  openAddForm(): void {
    this.showForm.set(true);
    this.editingProduct.set(null);
  }

  onAddSaved(data: ProductDraft): void {
    this.catalog.addProduct(data);
    this.showForm.set(false);
  }

  onUpdateSaved(data: ProductDraft): void {
    const ed = this.editingProduct();
    if (ed) {
      this.catalog.updateProduct(ed.id, data);
      this.editingProduct.set(null);
    }
  }

  cancelForm(): void {
    this.showForm.set(false);
    this.editingProduct.set(null);
  }

  startEdit(product: Product): void {
    this.editingProduct.set(product);
    this.showForm.set(false);
  }

  requestDelete(id: string): void {
    const product = this.catalog.products().find((p) => p.id === id);
    if (product) {
      this.deleteTarget.set({ id, name: product.name });
    }
  }

  confirmDelete(): void {
    const t = this.deleteTarget();
    if (t) {
      this.catalog.removeProduct(t.id);
      this.deleteTarget.set(null);
    }
  }

  cancelDelete(): void {
    this.deleteTarget.set(null);
  }
}
