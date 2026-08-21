import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { SeoService } from '../../core/services/seo.service';
import { ProductCategory } from '../../core/models/models';

@Component({
  selector: 'app-product-categories',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product-categories.html'
})
export class ProductCategoriesComponent implements OnInit {
  private productService = inject(ProductService);
  private seoService = inject(SeoService);

  readonly categories = signal<ProductCategory[]>([]);
  readonly isLoading = signal<boolean>(true);

  ngOnInit() {
    this.seoService.setPageSeo(
      'Product Categories - Geetam Traders Business Divisions',
      'Browse product categories: Industrial Electricals, Office Furniture, Safety Equipment, Lab Apparatus, Pipes & Hardware, Solar Systems.'
    );

    this.productService.getCategories().subscribe({
      next: (res) => {
        if (res.success) this.categories.set(res.data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }
}
