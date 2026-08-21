import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { NotificationService } from '../../core/services/notification.service';
import { ToastComponent } from '../../shared/components/toast/toast';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ToastComponent],
  templateUrl: './admin-login.html'
})
export class AdminLoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private notificationService = inject(NotificationService);
  private router = inject(Router);

  readonly isLoading = signal<boolean>(false);

  loginForm = this.fb.group({
    email: ['admin@geetamtraders.com', [Validators.required, Validators.email]],
    password: ['Admin@123', [Validators.required, Validators.minLength(6)]]
  });

  onSubmit() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    this.authService.login(this.loginForm.value as any).subscribe({
      next: (res) => {
        this.isLoading.set(false);
        if (res.success) {
          this.notificationService.success('Welcome to Geetam Traders Admin Dashboard');
          this.router.navigate(['/admin/dashboard']);
        } else {
          this.notificationService.error(res.message || 'Invalid admin credentials');
        }
      },
      error: (err) => {
        this.isLoading.set(false);
        this.notificationService.error(err.error?.message || 'Login failed. Please check credentials.');
      }
    });
  }
}
