import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { QuoteModalComponent } from '../../shared/components/quote-modal/quote-modal';

@Component({
  selector: 'app-government-supply',
  standalone: true,
  imports: [CommonModule, RouterModule, QuoteModalComponent],
  templateUrl: './government-supply.html'
})
export class GovernmentSupplyComponent implements OnInit {
  private seoService = inject(SeoService);

  ngOnInit() {
    this.seoService.setPageSeo(
      'Government Supply Capabilities & Tender Procurement',
      'Geetam Traders provides specialized tender execution, GeM marketplace direct orders, and certified product supplies for government departments across India.'
    );
  }
}
