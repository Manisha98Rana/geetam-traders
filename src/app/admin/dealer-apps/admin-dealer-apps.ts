import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DealerService } from '../../core/services/dealer.service';
import { NotificationService } from '../../core/services/notification.service';
import { DealerApplication } from '../../core/models/models';

@Component({
  selector: 'app-admin-dealer-apps',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="d-flex justify-content-between align-items-center mb-4">
      <div>
        <h3 class="fw-extrabold text-gt-primary mb-1">Dealer Applications</h3>
        <span class="text-muted small">Review incoming dealership & distribution partnership requests</span>
      </div>
    </div>

    <!-- Status Filter -->
    <div class="card-gt p-3 mb-4">
      <div class="d-flex gap-2 align-items-center">
        <span class="fw-semibold small text-muted me-2">Filter Status:</span>
        <button *ngFor="let s of ['All', 'Pending', 'Under Review', 'Approved', 'Rejected']" 
                (click)="filterStatus(s)" 
                class="btn btn-sm" 
                [ngClass]="selectedStatus === s ? 'btn-gt-primary' : 'btn-outline-secondary bg-white'">
          {{ s }}
        </button>
      </div>
    </div>

    <!-- Applications Table -->
    <div class="card-gt overflow-hidden">
      <div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="bg-light">
            <tr>
              <th>Applicant & Firm</th>
              <th>Location</th>
              <th>Business Type</th>
              <th>Years</th>
              <th>Products Interested</th>
              <th>Status</th>
              <th class="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let a of applications()">
              <td>
                <strong class="text-gt-primary d-block">{{ a.company_name }}</strong>
                <small class="text-muted">{{ a.name }} • {{ a.phone }}</small>
              </td>
              <td>
                <small class="d-block"><i class="bi bi-geo-alt me-1"></i> {{ a.city }}, {{ a.state }}</small>
                <small class="text-muted">{{ a.pincode }}</small>
              </td>
              <td><span class="badge bg-secondary">{{ a.business_type }}</span></td>
              <td><span class="badge bg-light text-dark border">{{ a.years_in_business }} Yrs</span></td>
              <td><small class="text-muted line-clamp-1" style="max-width: 200px;">{{ a.products_interested }}</small></td>
              <td>
                <select [ngModel]="a.status" (ngModelChange)="updateStatus(a, $event)" class="form-select form-select-sm"
                        [ngClass]="{
                          'bg-warning text-dark': a.status === 'Pending',
                          'bg-info text-white': a.status === 'Under Review',
                          'bg-success text-white': a.status === 'Approved',
                          'bg-danger text-white': a.status === 'Rejected'
                        }">
                  <option value="Pending">Pending</option>
                  <option value="Under Review">Under Review</option>
                  <option value="Approved">Approved</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </td>
              <td class="text-end">
                <button (click)="deleteApp(a)" class="btn btn-sm btn-outline-danger"><i class="bi bi-trash-fill"></i> Delete</button>
              </td>
            </tr>
            <tr *ngIf="applications().length === 0">
              <td colspan="7" class="text-center py-4 text-muted">No dealer applications found.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class AdminDealerAppsComponent implements OnInit {
  private dealerService = inject(DealerService);
  private notificationService = inject(NotificationService);

  readonly applications = signal<DealerApplication[]>([]);
  readonly isLoading = signal<boolean>(true);
  selectedStatus = 'All';

  ngOnInit() {
    this.loadApplications();
  }

  loadApplications() {
    this.isLoading.set(true);
    this.dealerService.getDealerApplications(this.selectedStatus).subscribe({
      next: (res) => {
        if (res.success) this.applications.set(res.data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  filterStatus(s: string) {
    this.selectedStatus = s;
    this.loadApplications();
  }

  updateStatus(a: DealerApplication, newStatus: string) {
    this.dealerService.updateDealerAppStatus(a.id, newStatus).subscribe({
      next: (res) => {
        if (res.success) {
          this.notificationService.success(`Application status updated to ${newStatus}`);
          this.loadApplications();
        }
      }
    });
  }

  deleteApp(a: DealerApplication) {
    if (confirm(`Delete application from ${a.company_name}?`)) {
      this.dealerService.deleteDealerApp(a.id).subscribe({
        next: (res) => {
          if (res.success) {
            this.notificationService.success('Application deleted');
            this.loadApplications();
          }
        }
      });
    }
  }
}
