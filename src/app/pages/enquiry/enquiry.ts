import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { EnquiryService } from '../../core/services/enquiry.service';
import { NotificationService } from '../../core/services/notification.service';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-enquiry',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="bg-gt-dark text-white py-5 text-center">
      <div class="container-xl py-2">
        <h1 class="display-5 fw-extrabold text-white">Commercial Quote & Tender Inquiry</h1>
        <p class="text-white-50">Direct wholesale quotation and government BOQ rate request form.</p>
      </div>
    </div>

    <section class="py-5 bg-gt-light">
      <div class="container-xl max-w-lg">
        <div class="card-gt p-4 p-md-5">
          <form [formGroup]="quoteForm" (ngSubmit)="onSubmit()">
            <div class="row g-3">
              <div class="col-md-6">
                <label class="form-label fw-semibold">Your Full Name <span class="text-danger">*</span></label>
                <input type="text" formControlName="name" class="form-control" placeholder="Full Name">
              </div>
              <div class="col-md-6">
                <label class="form-label fw-semibold">Company / Department Name</label>
                <input type="text" formControlName="company" class="form-control" placeholder="Department or Company">
              </div>
              <div class="col-md-6">
                <label class="form-label fw-semibold">Phone Number <span class="text-danger">*</span></label>
                <input type="tel" formControlName="phone" class="form-control" placeholder="+91 98290XXXXX">
              </div>
              <div class="col-md-6">
                <label class="form-label fw-semibold">Official Email <span class="text-danger">*</span></label>
                <input type="email" formControlName="email" class="form-control" placeholder="email@domain.com">
              </div>
              <div class="col-md-8">
                <label class="form-label fw-semibold">Product / Item Description</label>
                <input type="text" formControlName="product_name" class="form-control" placeholder="e.g. Electrical Panels / Executive Office Furniture">
              </div>
              <div class="col-md-4">
                <label class="form-label fw-semibold">Quantity</label>
                <input type="text" formControlName="quantity" class="form-control" placeholder="e.g. 100 Units">
              </div>
              <div class="col-12">
                <label class="form-label fw-semibold">Detailed Specification Requirements <span class="text-danger">*</span></label>
                <textarea formControlName="message" class="form-control" rows="4" placeholder="Detail your technical specs, target delivery date, GSTIN, or tender reference..."></textarea>
              </div>
            </div>
            <div class="mt-4 pt-3 border-top text-center">
              <button type="submit" class="btn btn-gt-accent btn-lg px-5 fw-bold" [disabled]="isSubmitting()">
                <span *ngIf="isSubmitting()" class="spinner-border spinner-border-sm me-2"></span>
                <i *ngIf="!isSubmitting()" class="bi bi-send-fill me-1"></i> Submit Quote Request
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  `
})
export class EnquiryComponent implements OnInit {
  private fb = inject(FormBuilder);
  private enquiryService = inject(EnquiryService);
  private notificationService = inject(NotificationService);
  private seoService = inject(SeoService);

  readonly isSubmitting = signal<boolean>(false);

  quoteForm = this.fb.group({
    name: ['', Validators.required],
    company: [''],
    phone: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    product_name: ['General Quotation Request'],
    quantity: ['1'],
    message: ['', [Validators.required, Validators.minLength(10)]]
  });

  ngOnInit() {
    this.seoService.setPageSeo('Request Quote / Commercial Enquiry - Geetam Traders', 'Request commercial price quote for bulk government or business procurement.');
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
          this.notificationService.success('Quote request submitted successfully!');
          this.quoteForm.reset();
        }
      },
      error: () => this.isSubmitting.set(false)
    });
  }
}
