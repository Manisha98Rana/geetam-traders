import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { QuoteModalComponent } from '../../shared/components/quote-modal/quote-modal';

@Component({
  selector: 'app-gem',
  standalone: true,
  imports: [CommonModule, RouterModule, QuoteModalComponent],
  template: `
    <div class="bg-gt-dark text-white py-5 text-center">
      <div class="container-xl py-2">
        <span class="badge badge-gem px-3 py-1 mb-2">Government e-Marketplace</span>
        <h1 class="display-5 fw-extrabold text-white">GeM Portal OEM & Primary Supplier</h1>
        <p class="text-white-50">Direct L1 Direct Purchase & Custom Bid Procurement Vendor (Vendor ID: GEM-OEM-GT-903819)</p>
      </div>
    </div>

    <section class="py-5 bg-white">
      <div class="container-xl">
        <div class="row align-items-center g-5">
          <div class="col-lg-6">
            <h2 class="fw-extrabold text-gt-primary mb-3">GeM Direct Purchase & Bidding Specialist</h2>
            <p class="text-muted" style="line-height: 1.8;">
              Geetam Traders is a verified <strong>OEM / Primary Seller on the GeM Portal</strong>. Government buyer officers can execute L1 Direct Orders up to ₹5,00,000, L1 comparison purchases up to ₹1,00,00,000, or invite us to custom bids and RA (Reverse Auctions).
            </p>
            <div class="row g-3 mb-4">
              <div class="col-6">
                <div class="p-3 border rounded bg-light text-center">
                  <h4 class="fw-bold text-success mb-1">Direct L1</h4>
                  <span class="small text-muted">Instant Cart Order</span>
                </div>
              </div>
              <div class="col-6">
                <div class="p-3 border rounded bg-light text-center">
                  <h4 class="fw-bold text-primary mb-1">Custom Bid</h4>
                  <span class="small text-muted">BOQ & Tender Bids</span>
                </div>
              </div>
            </div>
            <button type="button" class="btn btn-gt-accent px-4 py-2 fw-bold" (click)="quoteModal.openModal('GeM Portal Direct Purchase / Custom Bid Inquiry')">
              <i class="bi bi-cart-check-fill me-1"></i> Initiate GeM Order Inquiry
            </button>
          </div>
          <div class="col-lg-6 text-center">
            <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80" alt="GeM Portal Orders" class="img-fluid rounded-4 shadow border">
          </div>
        </div>
      </div>
    </section>

    <!-- Shared Quote Modal -->
    <app-quote-modal #quoteModal></app-quote-modal>
  `
})
export class GemComponent implements OnInit {
  private seoService = inject(SeoService);
  ngOnInit() {
    this.seoService.setPageSeo('GeM Portal Supplier - Geetam Traders', 'GeM portal verified OEM supplier for direct government purchases and custom tenders.');
  }
}
