import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EnquiryService } from '../../core/services/enquiry.service';
import { NotificationService } from '../../core/services/notification.service';
import { Enquiry } from '../../core/models/models';

@Component({
  selector: 'app-admin-enquiries',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="d-flex justify-content-between align-items-center mb-4">
      <div>
        <h3 class="fw-extrabold text-gt-primary mb-1">Quote & Tender Enquiries</h3>
        <span class="text-muted small">Manage commercial quotations submitted by buyers</span>
      </div>
    </div>

    <!-- Status Filter -->
    <div class="card-gt p-3 mb-4">
      <div class="d-flex gap-2 align-items-center">
        <span class="fw-semibold small text-muted me-2">Filter Status:</span>
        <button *ngFor="let s of ['All', 'New', 'Contacted', 'In Progress', 'Completed', 'Rejected']" 
                (click)="filterStatus(s)" 
                class="btn btn-sm" 
                [ngClass]="selectedStatus === s ? 'btn-gt-primary' : 'btn-outline-secondary bg-white'">
          {{ s }}
        </button>
      </div>
    </div>

    <!-- Enquiries Table -->
    <div class="card-gt overflow-hidden">
      <div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="bg-light">
            <tr>
              <th>Buyer / Company</th>
              <th>Contact Info</th>
              <th>Product Requirement</th>
              <th>Quantity</th>
              <th>Message / Specs</th>
              <th>Status</th>
              <th class="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let e of enquiries()">
              <td>
                <strong class="text-gt-primary d-block">{{ e.name }}</strong>
                <small class="text-muted">{{ e.company || 'Individual / N/A' }}</small>
              </td>
              <td>
                <small class="d-block"><i class="bi bi-telephone me-1"></i> {{ e.phone }}</small>
                <small class="text-muted"><i class="bi bi-envelope me-1"></i> {{ e.email }}</small>
              </td>
              <td><span class="badge bg-gt-primary text-white">{{ e.product_name || 'General' }}</span></td>
              <td><span class="badge bg-light text-dark border">{{ e.quantity }}</span></td>
              <td><small class="text-muted line-clamp-2" style="max-width: 250px;">{{ e.message }}</small></td>
              <td>
                <select [ngModel]="e.status" (ngModelChange)="updateStatus(e, $event)" class="form-select form-select-sm"
                        [ngClass]="{
                          'bg-danger text-white': e.status === 'New',
                          'bg-warning text-dark': e.status === 'Contacted',
                          'bg-info text-white': e.status === 'In Progress',
                          'bg-success text-white': e.status === 'Completed',
                          'bg-secondary text-white': e.status === 'Rejected'
                        }">
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </td>
              <td class="text-end">
                <button (click)="deleteEnquiry(e)" class="btn btn-sm btn-outline-danger"><i class="bi bi-trash-fill"></i> Delete</button>
              </td>
            </tr>
            <tr *ngIf="enquiries().length === 0">
              <td colspan="7" class="text-center py-4 text-muted">No quote enquiries found.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class AdminEnquiriesComponent implements OnInit {
  private enquiryService = inject(EnquiryService);
  private notificationService = inject(NotificationService);

  readonly enquiries = signal<Enquiry[]>([]);
  readonly isLoading = signal<boolean>(true);
  selectedStatus = 'All';

  ngOnInit() {
    this.loadEnquiries();
  }

  loadEnquiries() {
    this.isLoading.set(true);
    this.enquiryService.getEnquiries(this.selectedStatus).subscribe({
      next: (res) => {
        if (res.success) this.enquiries.set(res.data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  filterStatus(s: string) {
    this.selectedStatus = s;
    this.loadEnquiries();
  }

  updateStatus(e: Enquiry, newStatus: string) {
    this.enquiryService.updateEnquiryStatus(e.id, newStatus).subscribe({
      next: (res) => {
        if (res.success) {
          this.notificationService.success(`Status updated to ${newStatus}`);
          this.loadEnquiries();
        }
      }
    });
  }

  deleteEnquiry(e: Enquiry) {
    if (confirm(`Delete quote request from ${e.name}?`)) {
      this.enquiryService.deleteEnquiry(e.id).subscribe({
        next: (res) => {
          if (res.success) {
            this.notificationService.success('Enquiry deleted');
            this.loadEnquiries();
          }
        }
      });
    }
  }
}
