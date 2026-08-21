import { Component, ViewChild, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { QuoteModalComponent } from '../quote-modal/quote-modal';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule, QuoteModalComponent],
  templateUrl: './navbar.html',
  styles: [`
    .top-bar {
      background-color: var(--gt-dark);
      font-size: 0.8rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }
    .nav-link {
      font-weight: 700;
      font-size: 0.83rem;
      color: #334155;
      padding: 0.5rem 0.55rem !important;
      transition: color 0.2s;
      white-space: nowrap;
    }
    .nav-link:hover, .nav-link.active {
      color: var(--gt-primary-light) !important;
    }
    .sticky-top-nav {
      position: sticky;
      top: 0;
      z-index: 1040;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.06);
    }
  `]
})
export class NavbarComponent {
  @ViewChild('quoteModal') quoteModal!: QuoteModalComponent;
  readonly isMenuOpen = signal<boolean>(false);

  toggleMenu() {
    this.isMenuOpen.update(v => !v);
  }

  closeMenu() {
    this.isMenuOpen.set(false);
  }

  openQuoteModal(productName: string = '') {
    if (this.quoteModal) {
      this.quoteModal.openModal(productName);
    }
  }
}
