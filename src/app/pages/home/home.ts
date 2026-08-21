import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { CertificationService } from '../../core/services/certification.service';
import { DealerService } from '../../core/services/dealer.service';
import { SeoService } from '../../core/services/seo.service';
import { Product, ProductCategory, Certification, Dealer } from '../../core/models/models';
import { QuoteModalComponent } from '../../shared/components/quote-modal/quote-modal';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, QuoteModalComponent],
  templateUrl: './home.html',
  styles: [`
    .hero-section {
      background: linear-gradient(135deg, #091e36 0%, #0b2545 50%, #134074 100%);
      position: relative;
      overflow: hidden;
    }
    .hero-section::before {
      content: '';
      position: absolute;
      top: -50%;
      right: -20%;
      width: 600px;
      height: 600px;
      background: radial-gradient(circle, rgba(217, 119, 6, 0.15) 0%, rgba(0,0,0,0) 70%);
      border-radius: 50%;
      pointer-events: none;
    }
    .business-card {
      border-left: 4px solid var(--gt-accent);
      transition: transform 0.3s ease;
    }
    .business-card:hover {
      transform: translateY(-50px);
    }
  `]
})
export class HomeComponent implements OnInit {
  private productService = inject(ProductService);
  private certificationService = inject(CertificationService);
  private dealerService = inject(DealerService);
  private seoService = inject(SeoService);

  readonly featuredProducts = signal<Product[]>([]);
  readonly categories = signal<ProductCategory[]>([]);
  readonly certifications = signal<Certification[]>([]);
  readonly dealers = signal<Dealer[]>([]);
  readonly isLoading = signal<boolean>(true);

  ngOnInit() {
    this.seoService.setPageSeo(
      'Trusted Government Supplier, Master Distributor & Dealer',
      'Geetam Traders is a premier MSME, ISO, and GeM certified supplier of industrial electricals, office furniture, lab apparatus, and solar systems to government departments and institutions across India.'
    );

    this.loadData();
  }

  loadData() {
    this.isLoading.set(true);

    // Fetch Featured Products
    this.productService.getProducts({ featured: true, limit: 6 }).subscribe({
      next: (res) => {
        if (res.success) {
          this.featuredProducts.set(res.data);
        }
      }
    });

    // Fetch Categories
    this.productService.getCategories().subscribe({
      next: (res) => {
        if (res.success) {
          this.categories.set(res.data);
        }
      }
    });

    // Fetch Certifications
    this.certificationService.getCertifications().subscribe({
      next: (res) => {
        if (res.success) {
          this.certifications.set(res.data);
        }
      }
    });

    // Fetch Dealers (preview)
    this.dealerService.getDealers().subscribe({
      next: (res) => {
        if (res.success) {
          this.dealers.set(res.data.slice(0, 4));
        }
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }
}
