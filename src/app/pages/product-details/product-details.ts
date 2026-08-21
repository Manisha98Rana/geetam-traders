import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { SeoService } from '../../core/services/seo.service';
import { Product } from '../../core/models/models';
import { QuoteModalComponent } from '../../shared/components/quote-modal/quote-modal';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, RouterModule, QuoteModalComponent],
  templateUrl: './product-details.html'
})
export class ProductDetailsComponent implements OnInit {
  private productService = inject(ProductService);
  private seoService = inject(SeoService);
  private route = inject(ActivatedRoute);

  readonly product = signal<Product | null>(null);
  readonly selectedImage = signal<string>('');
  readonly activeTab = signal<'specs' | 'features' | 'desc'>('specs');
  readonly isLoading = signal<boolean>(true);
  readonly errorMsg = signal<string>('');

  ngOnInit() {
    this.route.params.subscribe(params => {
      const slug = params['slug'];
      if (slug) {
        this.loadProduct(slug);
      }
    });
  }

  loadProduct(slug: string) {
    this.isLoading.set(true);
    this.errorMsg.set('');

    this.productService.getProductBySlug(slug).subscribe({
      next: (res) => {
        if (res.success && res.data) {
          const p = res.data;
          this.product.set(p);
          this.selectedImage.set(p.main_image || 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80');

          this.seoService.setPageSeo(
            p.name,
            p.short_description || `Buy ${p.name} from Geetam Traders - Authorized Government Supplier and Master Distributor.`
          );
        } else {
          this.errorMsg.set('Product not found.');
        }
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMsg.set('Error loading product details.');
        this.isLoading.set(false);
      }
    });
  }

  selectImage(img: string) {
    this.selectedImage.set(img);
  }

  setTab(tab: 'specs' | 'features' | 'desc') {
    this.activeTab.set(tab);
  }
}
