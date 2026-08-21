import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { ToastComponent } from '../../shared/components/toast/toast';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, ToastComponent],
  templateUrl: './admin-layout.html',
  styles: [`
    .admin-wrapper {
      display: flex;
      height: 100vh;
      width: 100vw;
      overflow: hidden;
      background-color: #f1f5f9;
    }
    .admin-sidebar {
      width: 260px;
      height: 100vh;
      background-color: var(--gt-dark);
      color: #94a3b8;
      flex-shrink: 0;
      overflow-y: auto;
      transition: all 0.3s ease-in-out;
      z-index: 1030;
      border-right: 1px solid rgba(255, 255, 255, 0.05);
    }
    .admin-sidebar .nav-link {
      color: #94a3b8;
      font-weight: 500;
      padding: 0.75rem 1.25rem;
      border-radius: 6px;
      margin-bottom: 0.25rem;
      display: flex;
      align-items: center;
      gap: 0.75rem;
      transition: all 0.2s;
    }
    .admin-sidebar .nav-link:hover, .admin-sidebar .nav-link.active {
      color: #ffffff;
      background-color: rgba(255, 255, 255, 0.1);
    }
    .admin-content {
      flex-grow: 1;
      height: 100vh;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      min-width: 0;
    }
    
    @media (max-width: 767.98px) {
      .admin-sidebar {
        position: fixed;
        top: 0;
        left: 0;
        bottom: 0;
        box-shadow: 0 0 20px rgba(0,0,0,0.5);
      }
    }
  `]
})
export class AdminLayoutComponent {
  readonly authService = inject(AuthService);
  readonly isSidebarOpen = signal<boolean>(true);

  toggleSidebar() {
    this.isSidebarOpen.update(v => !v);
  }

  logout() {
    this.authService.logout();
  }
}
