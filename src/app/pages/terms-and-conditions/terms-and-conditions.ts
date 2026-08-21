import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-terms-and-conditions',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="bg-gt-dark text-white py-5 text-center">
      <div class="container-xl py-2">
        <h1 class="display-5 fw-extrabold text-white">Terms & Conditions</h1>
        <p class="text-white-50">Commercial Supply & Procurement Terms of Geetam Traders</p>
      </div>
    </div>

    <section class="py-5 bg-white">
      <div class="container-xl max-w-lg text-muted lh-lg">
        <h3 class="fw-bold text-gt-primary mb-3">1. Commercial Terms & Quotations</h3>
        <p>All price quotes issued by Geetam Traders remain valid for 30 calendar days unless specified otherwise in formal tender documentation. Taxes, GST rates, and freight levies apply per prevailing statutory regulations.</p>

        <h3 class="fw-bold text-gt-primary mb-3 mt-4">2. Warranty & Dispatch</h3>
        <p>Products supplied carry official manufacturer warranties. Inspection and pre-dispatch testing certificates (PDI) are issued prior to dispatch for government and institutional orders.</p>

        <h3 class="fw-bold text-gt-primary mb-3 mt-4">3. Jurisdiction</h3>
        <p>Any disputes arising out of contracts or commercial sales shall be subject to the exclusive jurisdiction of the courts in Jaipur, Rajasthan, India.</p>
      </div>
    </section>
  `
})
export class TermsAndConditionsComponent implements OnInit {
  private seoService = inject(SeoService);
  ngOnInit() {
    this.seoService.setPageSeo('Terms & Conditions - Geetam Traders', 'Commercial terms, warranty, and tender conditions of Geetam Traders.');
  }
}
