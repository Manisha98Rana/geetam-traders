import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { GalleryService } from '../../core/services/gallery.service';
import { NotificationService } from '../../core/services/notification.service';
import { GalleryItem } from '../../core/models/models';

@Component({
  selector: 'app-admin-gallery',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="d-flex justify-content-between align-items-center mb-4">
      <div>
        <h3 class="fw-extrabold text-gt-primary mb-1">Gallery Management</h3>
        <span class="text-muted small">Manage project & warehouse photos displayed on public website</span>
      </div>
      <button (click)="openAddModal()" class="btn btn-gt-accent fw-bold"><i class="bi bi-plus-lg me-1"></i> Add Gallery Item</button>
    </div>

    <div class="card-gt overflow-hidden">
      <div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="bg-light">
            <tr>
              <th style="width: 70px;">Image</th>
              <th>Title</th>
              <th>Category</th>
              <th>Description</th>
              <th>Status</th>
              <th class="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let item of items()">
              <td>
                <img [src]="item.image_path" class="rounded border" style="width: 50px; height: 50px; object-fit: cover;">
              </td>
              <td><strong class="text-gt-primary">{{ item.title }}</strong></td>
              <td><span class="badge bg-gt-primary">{{ item.category }}</span></td>
              <td><small class="text-muted line-clamp-1">{{ item.description }}</small></td>
              <td><span class="badge" [ngClass]="item.status ? 'bg-success' : 'bg-secondary'">{{ item.status ? 'Active' : 'Disabled' }}</span></td>
              <td class="text-end">
                <button (click)="deleteItem(item)" class="btn btn-sm btn-outline-danger"><i class="bi bi-trash-fill"></i></button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal Form -->
    <div *ngIf="isModalOpen()" class="modal fade show d-block" style="background-color: rgba(9,30,54,0.7);">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content border-0 shadow-lg">
          <div class="modal-header bg-gt-primary text-white py-3">
            <h5 class="modal-title fw-bold">Add Gallery Item</h5>
            <button type="button" class="btn-close btn-close-white" (click)="closeModal()"></button>
          </div>
          <div class="modal-body p-4">
            <form [formGroup]="galleryForm" (ngSubmit)="onSubmit()">
              <div class="mb-3">
                <label class="form-label fw-semibold">Title <span class="text-danger">*</span></label>
                <input type="text" formControlName="title" class="form-control" placeholder="Image title">
              </div>
              <div class="mb-3">
                <label class="form-label fw-semibold">Category <span class="text-danger">*</span></label>
                <input type="text" formControlName="category" class="form-control" placeholder="e.g. Government Supply / Logistics">
              </div>
              <div class="mb-3">
                <label class="form-label fw-semibold">Description</label>
                <textarea formControlName="description" class="form-control" rows="2"></textarea>
              </div>
              <div class="mb-3">
                <label class="form-label fw-semibold">Image Upload <span class="text-danger">*</span></label>
                <input type="file" (change)="onFileSelected($event)" accept="image/*" class="form-control">
              </div>
              <div class="form-check mb-3">
                <input type="checkbox" formControlName="status" class="form-check-input" id="galStat">
                <label class="form-check-label fw-semibold" for="galStat">Active / Published</label>
              </div>
              <div class="d-flex justify-content-end gap-2 pt-3 border-top">
                <button type="button" (click)="closeModal()" class="btn btn-outline-secondary">Cancel</button>
                <button type="submit" class="btn btn-gt-accent fw-bold" [disabled]="isSubmitting()">Save Item</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  `
})
export class AdminGalleryComponent implements OnInit {
  private fb = inject(FormBuilder);
  private galleryService = inject(GalleryService);
  private notificationService = inject(NotificationService);

  readonly items = signal<GalleryItem[]>([]);
  readonly isLoading = signal<boolean>(true);
  readonly isModalOpen = signal<boolean>(false);
  readonly isSubmitting = signal<boolean>(false);

  selectedFile: File | null = null;

  galleryForm = this.fb.group({
    title: ['', Validators.required],
    category: ['Government Supply', Validators.required],
    description: [''],
    status: [true]
  });

  ngOnInit() {
    this.loadGallery();
  }

  loadGallery() {
    this.isLoading.set(true);
    this.galleryService.getGalleryItems('', true).subscribe({
      next: (res) => {
        if (res.success) this.items.set(res.data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  openAddModal() {
    this.selectedFile = null;
    this.galleryForm.reset({ category: 'Government Supply', status: true });
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0] || null;
  }

  onSubmit() {
    if (this.galleryForm.invalid || !this.selectedFile) {
      this.galleryForm.markAllAsTouched();
      if (!this.selectedFile) this.notificationService.error('Please select an image file');
      return;
    }

    this.isSubmitting.set(true);
    const formData = new FormData();
    formData.append('title', this.galleryForm.get('title')?.value || '');
    formData.append('category', this.galleryForm.get('category')?.value || '');
    formData.append('description', this.galleryForm.get('description')?.value || '');
    formData.append('status', this.galleryForm.get('status')?.value ? '1' : '0');
    formData.append('image_path', this.selectedFile);

    this.galleryService.createGalleryItem(formData).subscribe({
      next: (res) => {
        this.isSubmitting.set(false);
        if (res.success) {
          this.notificationService.success('Gallery item added');
          this.closeModal();
          this.loadGallery();
        }
      },
      error: () => this.isSubmitting.set(false)
    });
  }

  deleteItem(item: GalleryItem) {
    if (confirm(`Delete gallery item "${item.title}"?`)) {
      this.galleryService.deleteGalleryItem(item.id).subscribe({
        next: (res) => {
          if (res.success) {
            this.notificationService.success('Gallery item deleted');
            this.loadGallery();
          }
        }
      });
    }
  }
}
