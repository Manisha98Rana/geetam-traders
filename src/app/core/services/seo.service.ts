import { Injectable, inject } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

@Injectable({
  providedIn: 'root'
})
export class SeoService {
  private titleService = inject(Title);
  private metaService = inject(Meta);

  setPageSeo(title: string, description?: string, keywords?: string) {
    const fullTitle = `${title} | Geetam Traders - Government Supplier & Distributor`;
    this.titleService.setTitle(fullTitle);

    const defaultDesc = 'Geetam Traders - Trusted Government Supplier, Distributor, Dealer & Trading Company. MSME, ISO, and GeM certified supplier of industrial electricals, office furniture, scientific apparatus, and solar systems.';

    this.metaService.updateTag({ name: 'description', content: description || defaultDesc });
    this.metaService.updateTag({ property: 'og:title', content: fullTitle });
    this.metaService.updateTag({ property: 'og:description', content: description || defaultDesc });
    this.metaService.updateTag({ property: 'og:type', content: 'website' });

    if (keywords) {
      this.metaService.updateTag({ name: 'keywords', content: keywords });
    } else {
      this.metaService.updateTag({ name: 'keywords', content: 'Geetam Traders, Government Supplier, GeM Portal Vendor, MSME Supplier, ISO Certified, Industrial Distributor, Dealer' });
    }
  }
}
