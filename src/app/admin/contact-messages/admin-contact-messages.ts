import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EnquiryService } from '../../core/services/enquiry.service';
import { NotificationService } from '../../core/services/notification.service';
import { ContactMessage } from '../../core/models/models';

@Component({
  selector: 'app-admin-contact-messages',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="d-flex justify-content-between align-items-center mb-4">
      <div>
        <h3 class="fw-extrabold text-gt-primary mb-1">Contact Messages</h3>
        <span class="text-muted small">Inquiries received via public Contact Us form</span>
      </div>
    </div>

    <div class="card-gt overflow-hidden">
      <div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="bg-light">
            <tr>
              <th>Sender</th>
              <th>Subject</th>
              <th>Message</th>
              <th>Status</th>
              <th class="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let m of messages()">
              <td>
                <strong class="text-gt-primary d-block">{{ m.name }}</strong>
                <small class="text-muted">{{ m.email }} • {{ m.phone || 'No phone' }}</small>
              </td>
              <td><span class="badge bg-gt-primary">{{ m.subject }}</span></td>
              <td><small class="text-muted line-clamp-2" style="max-width: 300px;">{{ m.message }}</small></td>
              <td>
                <span class="badge" [ngClass]="m.status === 'Unread' ? 'bg-danger' : 'bg-success'">{{ m.status }}</span>
              </td>
              <td class="text-end">
                <button *ngIf="m.status === 'Unread'" (click)="markRead(m)" class="btn btn-sm btn-outline-success me-1"><i class="bi bi-check2"></i> Mark Read</button>
                <button (click)="deleteMsg(m)" class="btn btn-sm btn-outline-danger"><i class="bi bi-trash-fill"></i></button>
              </td>
            </tr>
            <tr *ngIf="messages().length === 0">
              <td colspan="5" class="text-center py-4 text-muted">No contact messages found.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class AdminContactMessagesComponent implements OnInit {
  private enquiryService = inject(EnquiryService);
  private notificationService = inject(NotificationService);

  readonly messages = signal<ContactMessage[]>([]);
  readonly isLoading = signal<boolean>(true);

  ngOnInit() {
    this.loadMessages();
  }

  loadMessages() {
    this.isLoading.set(true);
    this.enquiryService.getContactMessages().subscribe({
      next: (res) => {
        if (res.success) this.messages.set(res.data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  markRead(m: ContactMessage) {
    this.enquiryService.updateContactStatus(m.id, 'Read').subscribe({
      next: (res) => {
        if (res.success) {
          this.notificationService.success('Message marked as read');
          this.loadMessages();
        }
      }
    });
  }

  deleteMsg(m: ContactMessage) {
    if (confirm(`Delete message from ${m.name}?`)) {
      this.enquiryService.deleteContactMessage(m.id).subscribe({
        next: (res) => {
          if (res.success) {
            this.notificationService.success('Message deleted');
            this.loadMessages();
          }
        }
      });
    }
  }
}
