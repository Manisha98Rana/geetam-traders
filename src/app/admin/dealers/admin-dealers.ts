import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormsModule } from '@angular/forms';
import { DealerService } from '../../core/services/dealer.service';
import { NotificationService } from '../../core/services/notification.service';
import { Dealer } from '../../core/models/models';

@Component({
  selector: 'app-admin-dealers',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './admin-dealers.html'
})
export class AdminDealersComponent implements OnInit {
  private fb = inject(FormBuilder);
  private dealerService = inject(DealerService);
  private notificationService = inject(NotificationService);

  readonly dealers = signal<Dealer[]>([]);
  readonly isLoading = signal<boolean>(true);
  readonly isModalOpen = signal<boolean>(false);
  readonly isSubmitting = signal<boolean>(false);
  readonly editingDealerId = signal<number | null>(null);

  selectedFile: File | null = null;
  imagePreview: string | null = null;

  searchQuery = '';

  dealerForm = this.fb.group({
    name: ['', Validators.required],
    company_name: ['', Validators.required],
    dealer_type: ['Authorized Dealer', Validators.required],
    address: ['', Validators.required],
    city: ['', Validators.required],
    state: ['', Validators.required],
    pincode: ['', Validators.required],
    phone: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    website: [''],
    description: [''],
    status: [true]
  });

  ngOnInit() {
    this.loadDealers();
  }

  loadDealers() {
    this.isLoading.set(true);
    this.dealerService.getDealers({ admin: true, search: this.searchQuery }).subscribe({
      next: (res) => {
        if (res.success) this.dealers.set(res.data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  openAddModal() {
    this.editingDealerId.set(null);
    this.selectedFile = null;
    this.imagePreview = null;
    this.dealerForm.reset({ dealer_type: 'Authorized Dealer', status: true });
    this.isModalOpen.set(true);
  }

  openEditModal(d: Dealer) {
    this.editingDealerId.set(d.id);
    this.selectedFile = null;
    this.imagePreview = d.logo || null;

    this.dealerForm.patchValue({
      name: d.name,
      company_name: d.company_name,
      dealer_type: d.dealer_type,
      address: d.address,
      city: d.city,
      state: d.state,
      pincode: d.pincode,
      phone: d.phone,
      email: d.email,
      website: d.website,
      description: d.description,
      status: Boolean(d.status)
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
    if (this.dealerForm.invalid) {
      this.dealerForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    const formData = new FormData();
    Object.keys(this.dealerForm.controls).forEach(key => {
      const val = this.dealerForm.get(key)?.value;
      if (val !== null && val !== undefined) {
        formData.append(key, val.toString());
      }
    });

    if (this.selectedFile) {
      formData.append('logo', this.selectedFile);
    }

    const isEdit = this.editingDealerId() !== null;
    const req = isEdit
      ? this.dealerService.updateDealer(this.editingDealerId()!, formData)
      : this.dealerService.createDealer(formData);

    req.subscribe({
      next: (res) => {
        this.isSubmitting.set(false);
        if (res.success) {
          this.notificationService.success(`Dealer ${isEdit ? 'updated' : 'added'} successfully`);
          this.closeModal();
          this.loadDealers();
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

  deleteDealer(d: Dealer) {
    if (confirm(`Delete dealer "${d.company_name}"?`)) {
      this.dealerService.deleteDealer(d.id).subscribe({
        next: (res) => {
          if (res.success) {
            this.notificationService.success('Dealer deleted');
            this.loadDealers();
          }
        }
      });
    }
  }
}
