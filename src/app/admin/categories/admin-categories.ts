import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ProductService } from '../../core/services/product.service';
import { NotificationService } from '../../core/services/notification.service';
import { ProductCategory } from '../../core/models/models';

@Component({
  selector: 'app-admin-categories',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './admin-categories.html'
})
export class AdminCategoriesComponent implements OnInit {
  private fb = inject(FormBuilder);
  private productService = inject(ProductService);
  private notificationService = inject(NotificationService);

  readonly categories = signal<ProductCategory[]>([]);
  readonly isLoading = signal<boolean>(true);
  readonly isModalOpen = signal<boolean>(false);
  readonly isSubmitting = signal<boolean>(false);
  readonly editingCategoryId = signal<number | null>(null);

  selectedFile: File | null = null;
  imagePreview: string | null = null;

  categoryForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    description: [''],
    status: [true]
  });

  ngOnInit() {
    this.loadCategories();
  }

  loadCategories() {
    this.isLoading.set(true);
    this.productService.getCategories(true).subscribe({
      next: (res) => {
        if (res.success) this.categories.set(res.data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  openAddModal() {
    this.editingCategoryId.set(null);
    this.selectedFile = null;
    this.imagePreview = null;
    this.categoryForm.reset({ status: true });
    this.isModalOpen.set(true);
  }

  openEditModal(c: ProductCategory) {
    this.editingCategoryId.set(c.id);
    this.selectedFile = null;
    this.imagePreview = c.image || null;
    this.categoryForm.patchValue({
      name: c.name,
      description: c.description,
      status: Boolean(c.status)
    });
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      const reader = new FileReader();
      reader.onload = () => this.imagePreview = reader.result as string;
      reader.readAsDataURL(file);
    }
  }

  onSubmit() {
    if (this.categoryForm.invalid) {
      this.categoryForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    const formData = new FormData();
    formData.append('name', this.categoryForm.get('name')?.value || '');
    formData.append('description', this.categoryForm.get('description')?.value || '');
    formData.append('status', this.categoryForm.get('status')?.value ? '1' : '0');

    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
    }

    const isEdit = this.editingCategoryId() !== null;
    const req = isEdit
      ? this.productService.updateCategory(this.editingCategoryId()!, formData)
      : this.productService.createCategory(formData);

    req.subscribe({
      next: (res) => {
        this.isSubmitting.set(false);
        if (res.success) {
          this.notificationService.success(`Category ${isEdit ? 'updated' : 'created'} successfully`);
          this.closeModal();
          this.loadCategories();
        } else {
          this.notificationService.error(res.message || 'Action failed');
        }
      },
      error: (err) => {
        this.isSubmitting.set(false);
        this.notificationService.error(err.error?.message || 'Server error');
      }
    });
  }

  deleteCategory(c: ProductCategory) {
    if (confirm(`Are you sure you want to delete category "${c.name}"?`)) {
      this.productService.deleteCategory(c.id).subscribe({
        next: (res) => {
          if (res.success) {
            this.notificationService.success('Category deleted');
            this.loadCategories();
          }
        }
      });
    }
  }
}
