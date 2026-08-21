import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CertificationService } from '../../core/services/certification.service';
import { NotificationService } from '../../core/services/notification.service';
import { Certification } from '../../core/models/models';

@Component({
  selector: 'app-admin-certifications',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="d-flex justify-content-between align-items-center mb-4">
      <div>
        <h3 class="fw-extrabold text-gt-primary mb-1">Certifications & Accreditations</h3>
        <span class="text-muted small">Manage MSME, ISO, GeM and BIS certificates</span>
      </div>
      <button (click)="openAddModal()" class="btn btn-gt-accent fw-bold"><i class="bi bi-plus-lg me-1"></i> Add Certificate</button>
    </div>

    <div class="card-gt overflow-hidden">
      <div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="bg-light">
            <tr>
              <th style="width: 70px;">Image</th>
              <th>Certificate Name</th>
              <th>Registration No</th>
              <th>Issued Date</th>
              <th>Status</th>
              <th class="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let c of certifications()">
              <td>
                <img [src]="c.certificate_image || 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=100&q=80'" class="rounded border" style="width: 48px; height: 48px; object-fit: cover;">
              </td>
              <td><strong class="text-gt-primary">{{ c.name }}</strong></td>
              <td><span class="badge bg-warning text-dark">{{ c.certificate_number }}</span></td>
              <td><small class="text-muted">{{ c.issued_date || 'N/A' }}</small></td>
              <td><span class="badge" [ngClass]="c.status ? 'bg-success' : 'bg-secondary'">{{ c.status ? 'Active' : 'Disabled' }}</span></td>
              <td class="text-end">
                <button (click)="openEditModal(c)" class="btn btn-sm btn-outline-primary me-1"><i class="bi bi-pencil-fill"></i> Edit</button>
                <button (click)="deleteCert(c)" class="btn btn-sm btn-outline-danger"><i class="bi bi-trash-fill"></i></button>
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
            <h5 class="modal-title fw-bold">{{ editingId() ? 'Edit Certificate' : 'Add Certificate' }}</h5>
            <button type="button" class="btn-close btn-close-white" (click)="closeModal()"></button>
          </div>
          <div class="modal-body p-4">
            <form [formGroup]="certForm" (ngSubmit)="onSubmit()">
              <div class="mb-3">
                <label class="form-label fw-semibold">Certificate Name <span class="text-danger">*</span></label>
                <input type="text" formControlName="name" class="form-control" placeholder="e.g. MSME Udyam Certificate">
              </div>
              <div class="mb-3">
                <label class="form-label fw-semibold">Certificate / Registration Number <span class="text-danger">*</span></label>
                <input type="text" formControlName="certificate_number" class="form-control" placeholder="UDYAM-RJ-14-XXXXXX">
              </div>
              <div class="mb-3">
                <label class="form-label fw-semibold">Issue Date</label>
                <input type="date" formControlName="issued_date" class="form-control">
              </div>
              <div class="mb-3">
                <label class="form-label fw-semibold">Description</label>
                <textarea formControlName="description" class="form-control" rows="2"></textarea>
              </div>
              <div class="mb-3">
                <label class="form-label fw-semibold">Document / Image Upload</label>
                <input type="file" (change)="onFileSelected($event)" accept="image/*" class="form-control">
              </div>
              <div class="form-check mb-3">
                <input type="checkbox" formControlName="status" class="form-check-input" id="certStat">
                <label class="form-check-label fw-semibold" for="certStat">Active Certificate</label>
              </div>
              <div class="d-flex justify-content-end gap-2 pt-3 border-top">
                <button type="button" (click)="closeModal()" class="btn btn-outline-secondary">Cancel</button>
                <button type="submit" class="btn btn-gt-accent fw-bold" [disabled]="isSubmitting()">Save Certificate</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  `
})
export class AdminCertificationsComponent implements OnInit {
  private fb = inject(FormBuilder);
  private certificationService = inject(CertificationService);
  private notificationService = inject(NotificationService);

  readonly certifications = signal<Certification[]>([]);
  readonly isLoading = signal<boolean>(true);
  readonly isModalOpen = signal<boolean>(false);
  readonly isSubmitting = signal<boolean>(false);
  readonly editingId = signal<number | null>(null);

  selectedFile: File | null = null;

  certForm = this.fb.group({
    name: ['', Validators.required],
    certificate_number: ['', Validators.required],
    issued_date: [''],
    description: [''],
    status: [true]
  });

  ngOnInit() {
    this.loadCertifications();
  }

  loadCertifications() {
    this.isLoading.set(true);
    this.certificationService.getCertifications(true).subscribe({
      next: (res) => {
        if (res.success) this.certifications.set(res.data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  openAddModal() {
    this.editingId.set(null);
    this.selectedFile = null;
    this.certForm.reset({ status: true });
    this.isModalOpen.set(true);
  }

  openEditModal(c: Certification) {
    this.editingId.set(c.id);
    this.selectedFile = null;
    this.certForm.patchValue({
      name: c.name,
      certificate_number: c.certificate_number,
      issued_date: c.issued_date,
      description: c.description,
      status: Boolean(c.status)
    });
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0] || null;
  }

  onSubmit() {
    if (this.certForm.invalid) {
      this.certForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    const formData = new FormData();
    Object.keys(this.certForm.controls).forEach(key => {
      const val = this.certForm.get(key)?.value;
      if (val !== null && val !== undefined) {
        formData.append(key, val.toString());
      }
    });

    if (this.selectedFile) {
      formData.append('certificate_image', this.selectedFile);
    }

    const isEdit = this.editingId() !== null;
    const req = isEdit
      ? this.certificationService.updateCertification(this.editingId()!, formData)
      : this.certificationService.createCertification(formData);

    req.subscribe({
      next: (res) => {
        this.isSubmitting.set(false);
        if (res.success) {
          this.notificationService.success(`Certification ${isEdit ? 'updated' : 'added'}`);
          this.closeModal();
          this.loadCertifications();
        }
      },
      error: () => this.isSubmitting.set(false)
    });
  }

  deleteCert(c: Certification) {
    if (confirm(`Delete certificate "${c.name}"?`)) {
      this.certificationService.deleteCertification(c.id).subscribe({
        next: (res) => {
          if (res.success) {
            this.notificationService.success('Certificate deleted');
            this.loadCertifications();
          }
        }
      });
    }
  }
}
