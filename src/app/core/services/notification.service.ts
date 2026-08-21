import { Injectable, signal } from '@angular/core';

export interface ToastMessage {
  id: number;
  type: 'success' | 'danger' | 'warning' | 'info';
  title?: string;
  text: string;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  readonly toasts = signal<ToastMessage[]>([]);
  private counter = 0;

  show(text: string, type: 'success' | 'danger' | 'warning' | 'info' = 'success', title?: string) {
    const id = ++this.counter;
    const toast: ToastMessage = { id, type, text, title };
    this.toasts.update(current => [...current, toast]);

    setTimeout(() => {
      this.remove(id);
    }, 4000);
  }

  success(text: string, title: string = 'Success') {
    this.show(text, 'success', title);
  }

  error(text: string, title: string = 'Error') {
    this.show(text, 'danger', title);
  }

  warning(text: string, title: string = 'Warning') {
    this.show(text, 'warning', title);
  }

  info(text: string, title: string = 'Information') {
    this.show(text, 'info', title);
  }

  remove(id: number) {
    this.toasts.update(current => current.filter(t => t.id !== id));
  }
}
