import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-msme',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="bg-gt-dark text-white py-5 text-center">
      <div class="container-xl py-2">
        <span class="badge badge-msme px-3 py-1 mb-2">Govt of India Accredited</span>
        <h1 class="display-5 fw-extrabold text-white">MSME Udyam Registration</h1>
        <p class="text-white-50">Empaneled Micro, Small & Medium Enterprise (Udyam Registration: UDYAM-RJ-14-0029182)</p>
      </div>
    </div>

    <section class="py-5 bg-white">
      <div class="container-xl">
        <div class="row align-items-center g-5">
          <div class="col-lg-6">
            <h2 class="fw-extrabold text-gt-primary mb-3">MSME Benefits for Government Buyers</h2>
            <p class="text-muted" style="line-height: 1.8;">
              As a registered MSME enterprise under the Ministry of Micro, Small and Medium Enterprises, Govt. of India, <strong>Geetam Traders</strong> offers key statutory procurement benefits to government departments and PSUs under the Public Procurement Policy:
            </p>
            <ul class="list-unstyled text-muted">
              <li class="mb-2"><i class="bi bi-check-circle-fill text-success me-2"></i> <strong>Exemption from EMD (Earnest Money Deposit):</strong> Eligible for tender fee waiver and bid security declaration.</li>
              <li class="mb-2"><i class="bi bi-check-circle-fill text-success me-2"></i> <strong>Price Preference (L1 + 15%):</strong> Mandatory purchase preference for registered MSME suppliers.</li>
              <li class="mb-2"><i class="bi bi-check-circle-fill text-success me-2"></i> <strong>Reserved Tender Categories:</strong> Authorized supplier for 358 items exclusively reserved for MSME procurement.</li>
            </ul>
            <a routerLink="/enquiry" class="btn btn-gt-accent mt-3 px-4 py-2 fw-bold">Submit MSME Tender Inquiry</a>
          </div>
          <div class="col-lg-6 text-center">
            <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80" alt="MSME Certificate" class="img-fluid rounded-4 shadow border">
          </div>
        </div>
      </div>
    </section>
  `
})
export class MsmeComponent implements OnInit {
  private seoService = inject(SeoService);
  ngOnInit() {
    this.seoService.setPageSeo('MSME Udyam Certification - Geetam Traders', 'Detailed MSME registration info and tender benefits for government procurement.');
  }
}
