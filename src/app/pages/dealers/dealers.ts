import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DealerService } from '../../core/services/dealer.service';
import { SeoService } from '../../core/services/seo.service';
import { Dealer } from '../../core/models/models';

@Component({
  selector: 'app-dealers',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './dealers.html'
})
export class DealersComponent implements OnInit {
  private dealerService = inject(DealerService);
  private seoService = inject(SeoService);

  readonly dealers = signal<Dealer[]>([]);
  readonly states = signal<string[]>([]);
  readonly cities = signal<string[]>([]);
  readonly types = signal<string[]>([]);
  readonly isLoading = signal<boolean>(true);

  // Filters
  selectedState = '';
  selectedCity = '';
  selectedType = '';
  searchQuery = '';

  ngOnInit() {
    this.seoService.setPageSeo(
      'Dealers & Distributors Network - Geetam Traders',
      'Locate authorized dealers, distributors, and regional commercial stockists for Geetam Traders products across Indian states.'
    );

    this.loadDealers();
  }

  loadDealers() {
    this.isLoading.set(true);
    this.dealerService.getDealers({
      state: this.selectedState,
      city: this.selectedCity,
      dealer_type: this.selectedType,
      search: this.searchQuery
    }).subscribe({
      next: (res) => {
        if (res.success) {
          this.dealers.set(res.data);
          if (res.filters) {
            this.states.set(res.filters.states || []);
            this.cities.set(res.filters.cities || []);
            this.types.set(res.filters.types || []);
          }
        }
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  onFilterChange() {
    this.loadDealers();
  }

  resetFilters() {
    this.selectedState = '';
    this.selectedCity = '';
    this.selectedType = '';
    this.searchQuery = '';
    this.loadDealers();
  }
}
