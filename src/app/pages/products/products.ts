import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../core/services/product.service';
import { SeoService } from '../../core/services/seo.service';
import { Product, ProductCategory } from '../../core/models/models';
import { QuoteModalComponent } from '../../shared/components/quote-modal/quote-modal';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, QuoteModalComponent],
  templateUrl: './products.html'
})
export class ProductsComponent implements OnInit {
  private productService = inject(ProductService);
  private seoService = inject(SeoService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  readonly products = signal<Product[]>([]);
  readonly categories = signal<ProductCategory[]>([]);
  readonly isLoading = signal<boolean>(true);

  // Filters & State
  selectedCategory = '';
  searchQuery = '';
  currentPage = 1;
  totalPages = 1;
  totalProducts = 0;

  ngOnInit() {
    this.seoService.setPageSeo(
      'Product Catalog - Government & Institutional Supplies',
      'Explore Geetam Traders dynamic catalog of industrial electrical switchgear, modular office furniture, lab apparatus, solar systems, and heavy hardware.'
    );

    this.productService.getCategories().subscribe(res => {
      if (res.success) this.categories.set(res.data);
    });

    this.route.queryParams.subscribe(params => {
      this.selectedCategory = params['category'] || '';
      this.searchQuery = params['search'] || '';
      this.currentPage = parseInt(params['page']) || 1;
      this.loadProducts();
    });
  }

  loadProducts() {
    this.isLoading.set(true);
    this.productService.getProducts({
      category: this.selectedCategory,
      search: this.searchQuery,
      page: this.currentPage,
      limit: 9
    }).subscribe({
      next: (res) => {
        if (res.success) {
          this.products.set(res.data);
          this.totalProducts = res.pagination.total;
          this.totalPages = res.pagination.totalPages;
        }
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  onFilterChange() {
    this.currentPage = 1;
    this.updateQueryParams();
  }

  onSearchSubmit() {
    this.currentPage = 1;
    this.updateQueryParams();
  }

  clearFilters() {
    this.selectedCategory = '';
    this.searchQuery = '';
    this.currentPage = 1;
    this.updateQueryParams();
  }

  changePage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updateQueryParams();
    }
  }

  private updateQueryParams() {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        category: this.selectedCategory || null,
        search: this.searchQuery || null,
        page: this.currentPage > 1 ? this.currentPage : null
      },
      queryParamsHandling: 'merge'
    });
  }
}
