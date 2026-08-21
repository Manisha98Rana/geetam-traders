import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { QuoteModalComponent } from '../../shared/components/quote-modal/quote-modal';

@Component({
  selector: 'app-industries',
  standalone: true,
  imports: [CommonModule, RouterModule, QuoteModalComponent],
  templateUrl: './industries.html'
})
export class IndustriesComponent implements OnInit {
  private seoService = inject(SeoService);

  ngOnInit() {
    this.seoService.setPageSeo(
      'Industries & Sector Applications - Geetam Traders',
      'Targeted procurement solutions for Indian Railways, Power Sub-Stations, Public Works, Central Universities, Municipalities, and Hospitals.'
    );
  }
}
