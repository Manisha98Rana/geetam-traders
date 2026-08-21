import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { DealerService } from '../../core/services/dealer.service';
import { NotificationService } from '../../core/services/notification.service';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-become-a-dealer',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './become-a-dealer.html'
})
export class BecomeADealerComponent implements OnInit {
  private fb = inject(FormBuilder);
  private dealerService = inject(DealerService);
  private notificationService = inject(NotificationService);
  private seoService = inject(SeoService);

  readonly isSubmitting = signal<boolean>(false);

  dealerForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    company_name: ['', Validators.required],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9+\s-]{8,15}$/)]],
    email: ['', [Validators.required, Validators.email]],
    address: ['', Validators.required],
    city: ['', Validators.required],
    state: ['', Validators.required],
    pincode: ['', [Validators.required, Validators.pattern(/^[0-9]{6}$/)]],
    business_type: ['Proprietorship', Validators.required],
    years_in_business: [3, [Validators.required, Validators.min(0)]],
    products_interested: ['', Validators.required],
    message: ['']
  });

  ngOnInit() {
    this.seoService.setPageSeo(
      'Become a Dealer / Authorized Stockist - Geetam Traders',
      'Register your business to become an authorized dealer or regional distributor for Geetam Traders products in your territory.'
    );
  }

  onSubmit() {
    if (this.dealerForm.invalid) {
      this.dealerForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    this.dealerService.submitDealerApplication(this.dealerForm.value as any).subscribe({
      next: (res) => {
        this.isSubmitting.set(false);
        if (res.success) {
          this.notificationService.success('Your dealership registration application has been submitted. Our dealer onboarding team will contact you.', 'Application Submitted');
          this.dealerForm.reset({ business_type: 'Proprietorship', years_in_business: 3 });
        } else {
          this.notificationService.error(res.message || 'Failed to submit application');
        }
      },
      error: () => {
        this.isSubmitting.set(false);
        this.notificationService.error('Error submitting application. Please try again.');
      }
    });
  }
}
