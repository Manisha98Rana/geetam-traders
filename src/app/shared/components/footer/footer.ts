import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './footer.html',
  styles: [`
    footer {
      background-color: var(--gt-dark);
      color: #cbd5e1;
    }
    a.footer-link {
      color: #94a3b8;
      text-decoration: none;
      transition: color 0.2s, padding-left 0.2s;
      display: inline-block;
      margin-bottom: 0.5rem;
    }
    a.footer-link:hover {
      color: var(--gt-accent);
      padding-left: 4px;
    }
    .footer-heading {
      color: #ffffff;
      font-size: 1.1rem;
      font-weight: 700;
      margin-bottom: 1.25rem;
      position: relative;
    }
    .footer-heading::after {
      content: '';
      position: absolute;
      left: 0;
      bottom: -6px;
      width: 32px;
      height: 3px;
      background-color: var(--gt-accent);
      border-radius: 2px;
    }
  `]
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}
