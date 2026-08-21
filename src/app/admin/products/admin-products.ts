import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormsModule } from '@angular/forms';
import { ProductService } from '../../core/services/product.service';
import { NotificationService } from '../../core/services/notification.service';
import { Product, ProductCategory } from '../../core/models/models';

@Component({
  selector: 'app-admin-products',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './admin-products.html'
})
export class AdminProductsComponent implements OnInit {
  private fb = inject(FormBuilder);
  private productService = inject(ProductService);
  private notificationService = inject(NotificationService);

  readonly products = signal<Product[]>([]);
  readonly categories = signal<ProductCategory[]>([]);
  readonly isLoading = signal<boolean>(true);
  readonly isModalOpen = signal<boolean>(false);
  readonly isSubmitting = signal<boolean>(false);
  readonly editingProductId = signal<number | null>(null);

  selectedFile: File | null = null;
  imagePreview: string | null = null;

  searchQuery = '';
  selectedCategory = '';

  productForm = this.fb.group({
    category_id: ['', Validators.required],
    name: ['', [Validators.required, Validators.minLength(3)]],
    short_description: ['', Validators.required],
    full_description: [''],
    specifications: [''],
    features: [''],
    featured: [false],
    status: [true]
  });

  ngOnInit() {
    this.loadCategories();
    this.loadProducts();
  }

  loadCategories() {
    this.productService.getCategories(true).subscribe(res => {
      if (res.success) this.categories.set(res.data);
    });
  }

  loadProducts() {
    this.isLoading.set(true);
    this.productService.getProducts({
      admin: true,
      search: this.searchQuery,
      category: this.selectedCategory,
      limit: 50
    }).subscribe({
      next: (res) => {
        if (res.success) this.products.set(res.data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  openAddModal() {
    this.editingProductId.set(null);
    this.selectedFile = null;
    this.imagePreview = null;
    this.productForm.reset({
      category_id: '',
      featured: false,
      status: true
    });
    this.isModalOpen.set(true);
  }

  openEditModal(p: Product) {
    this.editingProductId.set(p.id);
    this.selectedFile = null;
    this.imagePreview = p.main_image || null;

    this.productForm.patchValue({
      category_id: p.category_id.toString(),
      name: p.name,
      short_description: p.short_description,
      full_description: p.full_description,
      specifications: p.specifications,
      features: p.features,
      featured: Boolean(p.featured),
      status: Boolean(p.status)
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
      reader.onload = () => {
        this.imagePreview = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  onSubmit() {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    const formData = new FormData();
    Object.keys(this.productForm.controls).forEach(key => {
      const val = this.productForm.get(key)?.value;
      if (val !== null && val !== undefined) {
        formData.append(key, val.toString());
      }
    });

    if (this.selectedFile) {
      formData.append('main_image', this.selectedFile);
    }

    const isEdit = this.editingProductId() !== null;
    const req = isEdit
      ? this.productService.updateProduct(this.editingProductId()!, formData)
      : this.productService.createProduct(formData);

    req.subscribe({
      next: (res) => {
        this.isSubmitting.set(false);
        if (res.success) {
          this.notificationService.success(`Product ${isEdit ? 'updated' : 'created'} successfully`);
          this.closeModal();
          this.loadProducts();
        } else {
          this.notificationService.error(res.message || 'Action failed');
        }
      },
      error: (err) => {
        this.isSubmitting.set(false);
        this.notificationService.error(err.error?.message || 'Server error occurred');
      }
    });
  }

  toggleFeatured(p: Product) {
    this.productService.toggleFeatured(p.id).subscribe({
      next: (res) => {
        if (res.success) {
          this.notificationService.info(`Featured status updated for ${p.name}`);
          this.loadProducts();
        }
      }
    });
  }

  toggleStatus(p: Product) {
    this.productService.toggleStatus(p.id).subscribe({
      next: (res) => {
        if (res.success) {
          this.notificationService.info(`Status updated for ${p.name}`);
          this.loadProducts();
        }
      }
    });
  }

  deleteProduct(p: Product) {
    if (confirm(`Are you sure you want to delete product "${p.name}"?`)) {
      this.productService.deleteProduct(p.id).subscribe({
        next: (res) => {
          if (res.success) {
            this.notificationService.success('Product deleted successfully');
            this.loadProducts();
          }
        }
      });
    }
  }
}
