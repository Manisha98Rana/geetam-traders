import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-privacy-policy',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="bg-gt-dark text-white py-5 text-center">
      <div class="container-xl py-2">
        <h1 class="display-5 fw-extrabold text-white">Privacy Policy</h1>
        <p class="text-white-50">Data Protection & Privacy Terms for Geetam Traders Portal</p>
      </div>
    </div>

    <section class="py-5 bg-white">
      <div class="container-xl max-w-lg text-muted lh-lg">
        <h3 class="fw-bold text-gt-primary mb-3">1. Information We Collect</h3>
        <p>Geetam Traders collects business and personal information provided voluntarily during quote requests, dealer applications, and contact inquiries (including name, company name, GSTIN, phone number, and email address).</p>
        
        <h3 class="fw-bold text-gt-primary mb-3 mt-4">2. Use of Information</h3>
        <p>Your details are strictly used for commercial quotation generation, tender verification, dealer onboarding, and government procurement order dispatches. We do not sell or rent data to third-party advertisers.</p>
        
        <h3 class="fw-bold text-gt-primary mb-3 mt-4">3. Data Security</h3>
        <p>We implement industry-standard encryption, SSL protocols, and access controls to ensure the confidentiality of your trade inquiries and tender documents.</p>
      </div>
    </section>
  `
})
export class PrivacyPolicyComponent implements OnInit {
  private seoService = inject(SeoService);
  ngOnInit() {
    this.seoService.setPageSeo('Privacy Policy - Geetam Traders', 'Privacy policy and data protection terms of Geetam Traders.');
  }
}
