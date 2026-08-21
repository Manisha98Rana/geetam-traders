import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GalleryService } from '../../core/services/gallery.service';
import { SeoService } from '../../core/services/seo.service';
import { GalleryItem } from '../../core/models/models';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gallery.html'
})
export class GalleryComponent implements OnInit {
  private galleryService = inject(GalleryService);
  private seoService = inject(SeoService);

  readonly items = signal<GalleryItem[]>([]);
  readonly categories = signal<string[]>([]);
  readonly selectedCategory = signal<string>('All');
  readonly isLoading = signal<boolean>(true);

  ngOnInit() {
    this.seoService.setPageSeo(
      'Project Gallery - Geetam Traders Dispatches & Installations',
      'View photos of Geetam Traders government project supplies, warehouse logistics, substation installations, and secretariat office setups.'
    );

    this.loadGallery();
  }

  loadGallery(category: string = 'All') {
    this.selectedCategory.set(category);
    this.isLoading.set(true);

    this.galleryService.getGalleryItems(category === 'All' ? '' : category).subscribe({
      next: (res) => {
        if (res.success) {
          this.items.set(res.data);
          if (res.categories) this.categories.set(['All', ...res.categories]);
        }
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }
}
