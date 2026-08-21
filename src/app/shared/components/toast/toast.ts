import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="toast-container position-fixed bottom-0 end-0 p-3" style="z-index: 1100;">
      <div 
        *ngFor="let toast of notificationService.toasts()" 
        class="toast show align-items-center border-0 mb-2 shadow-lg text-white bg-{{ toast.type }}"
        role="alert" 
        aria-live="assertive" 
        aria-atomic="true">
        <div class="d-flex">
          <div class="toast-body">
            <strong *ngIf="toast.title" class="d-block me-auto">{{ toast.title }}</strong>
            {{ toast.text }}
          </div>
          <button 
            type="button" 
            class="btn-close btn-close-white me-2 m-auto" 
            (click)="notificationService.remove(toast.id)" 
            aria-label="Close"></button>
        </div>
      </div>
    </div>
  `
})
export class ToastComponent {
  readonly notificationService = inject(NotificationService);
}
