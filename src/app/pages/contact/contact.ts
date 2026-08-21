import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { EnquiryService } from '../../core/services/enquiry.service';
import { NotificationService } from '../../core/services/notification.service';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.html'
})
export class ContactComponent implements OnInit {
  private fb = inject(FormBuilder);
  private enquiryService = inject(EnquiryService);
  private notificationService = inject(NotificationService);
  private seoService = inject(SeoService);

  readonly isSubmitting = signal<boolean>(false);

  contactForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    subject: ['', Validators.required],
    message: ['', [Validators.required, Validators.minLength(10)]]
  });

  ngOnInit() {
    this.seoService.setPageSeo(
      'Contact Us - Geetam Traders Corporate Headquarters',
      'Get in touch with Geetam Traders corporate office in Jaipur for government supply inquiries, dealer partnerships, and product support.'
    );
  }

  onSubmit() {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    this.enquiryService.submitContact(this.contactForm.value as any).subscribe({
      next: (res) => {
        this.isSubmitting.set(false);
        if (res.success) {
          this.notificationService.success('Thank you for contacting Geetam Traders. We have received your message.', 'Message Sent');
          this.contactForm.reset();
        } else {
          this.notificationService.error(res.message || 'Failed to send message');
        }
      },
      error: () => {
        this.isSubmitting.set(false);
        this.notificationService.error('Error submitting message. Please try again.');
      }
    });
  }
}
