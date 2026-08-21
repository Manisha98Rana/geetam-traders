import { Component, inject, signal, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { EnquiryService } from '../../../core/services/enquiry.service';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-quote-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './quote-modal.html'
})
export class QuoteModalComponent {
  private fb = inject(FormBuilder);
  private enquiryService = inject(EnquiryService);
  private notificationService = inject(NotificationService);

  @Input() productName: string = '';
  readonly isOpen = signal<boolean>(false);
  readonly isSubmitting = signal<boolean>(false);

  quoteForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    company: [''],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9+\s-]{8,15}$/)]],
    email: ['', [Validators.required, Validators.email]],
    product_name: [''],
    quantity: ['1 Unit', Validators.required],
    message: ['', [Validators.required, Validators.minLength(10)]]
  });

  openModal(productName: string = '') {
    this.productName = productName;
    this.quoteForm.patchValue({
      product_name: productName || 'General Quotation / Government Tender Inquiry'
    });
    this.isOpen.set(true);
  }

  closeModal() {
    this.isOpen.set(false);
  }

  onSubmit() {
    if (this.quoteForm.invalid) {
      this.quoteForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    this.enquiryService.submitEnquiry(this.quoteForm.value as any).subscribe({
      next: (res) => {
        this.isSubmitting.set(false);
        if (res.success) {
          this.notificationService.success('Your quotation request has been submitted. Our commercial team will contact you shortly.', 'Request Submitted');
          this.quoteForm.reset();
          this.closeModal();
        } else {
          this.notificationService.error(res.message || 'Failed to submit quote request');
        }
      },
      error: (err) => {
        this.isSubmitting.set(false);
        this.notificationService.error('Error connecting to server. Please try again.');
      }
    });
  }
}
