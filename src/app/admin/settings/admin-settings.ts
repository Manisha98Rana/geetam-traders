import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { SettingService } from '../../core/services/setting.service';
import { AuthService } from '../../core/services/auth.service';
import { NotificationService } from '../../core/services/notification.service';

@Component({
  selector: 'app-admin-settings',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="d-flex justify-content-between align-items-center mb-4">
      <div>
        <h3 class="fw-extrabold text-gt-primary mb-1">Site Settings & Security</h3>
        <span class="text-muted small">Update corporate contact info, hero banner copy, and admin password</span>
      </div>
    </div>

    <div class="row g-4">
      
      <!-- Site Contact & Header Settings -->
      <div class="col-lg-8">
        <div class="card-gt p-4">
          <h5 class="fw-bold text-gt-primary mb-3"><i class="bi bi-sliders text-warning me-2"></i> Corporate Site Settings</h5>
          <form [formGroup]="settingsForm" (ngSubmit)="onSaveSettings()">
            <div class="row g-3">
              <div class="col-md-6">
                <label class="form-label fw-semibold">Company Name</label>
                <input type="text" formControlName="company_name" class="form-control">
              </div>
              <div class="col-md-6">
                <label class="form-label fw-semibold">Primary Phone Number</label>
                <input type="text" formControlName="phone" class="form-control">
              </div>
              <div class="col-md-6">
                <label class="form-label fw-semibold">Primary Email</label>
                <input type="email" formControlName="email" class="form-control">
              </div>
              <div class="col-md-6">
                <label class="form-label fw-semibold">GeM Vendor ID</label>
                <input type="text" formControlName="gem_vendor_id" class="form-control">
              </div>
              <div class="col-md-6">
                <label class="form-label fw-semibold">MSME Reg No</label>
                <input type="text" formControlName="msme_reg_no" class="form-control">
              </div>
              <div class="col-md-6">
                <label class="form-label fw-semibold">ISO Cert No</label>
                <input type="text" formControlName="iso_cert_no" class="form-control">
              </div>
              <div class="col-12">
                <label class="form-label fw-semibold">Corporate Office Address</label>
                <input type="text" formControlName="address" class="form-control">
              </div>
              <div class="col-12">
                <label class="form-label fw-semibold">Hero Banner Title</label>
                <input type="text" formControlName="hero_title" class="form-control">
              </div>
              <div class="col-12">
                <label class="form-label fw-semibold">Hero Banner Subtitle</label>
                <textarea formControlName="hero_subtitle" class="form-control" rows="2"></textarea>
              </div>
            </div>
            <div class="mt-4 pt-3 border-top text-end">
              <button type="submit" class="btn btn-gt-accent fw-bold" [disabled]="isSavingSettings()">
                <span *ngIf="isSavingSettings()" class="spinner-border spinner-border-sm me-1"></span> Save Settings
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Password Change Card -->
      <div class="col-lg-4">
        <div class="card-gt p-4">
          <h5 class="fw-bold text-gt-primary mb-3"><i class="bi bi-key-fill text-danger me-2"></i> Change Password</h5>
          <form [formGroup]="pwdForm" (ngSubmit)="onChangePassword()">
            <div class="mb-3">
              <label class="form-label fw-semibold small">Current Password</label>
              <input type="password" formControlName="currentPassword" class="form-control" placeholder="••••••••">
            </div>
            <div class="mb-3">
              <label class="form-label fw-semibold small">New Password</label>
              <input type="password" formControlName="newPassword" class="form-control" placeholder="••••••••">
            </div>
            <button type="submit" class="btn btn-outline-danger w-100 fw-bold" [disabled]="isChangingPwd()">
              <span *ngIf="isChangingPwd()" class="spinner-border spinner-border-sm me-1"></span> Update Password
            </button>
          </form>
        </div>
      </div>

    </div>
  `
})
export class AdminSettingsComponent implements OnInit {
  private fb = inject(FormBuilder);
  private settingService = inject(SettingService);
  private authService = inject(AuthService);
  private notificationService = inject(NotificationService);

  readonly isSavingSettings = signal<boolean>(false);
  readonly isChangingPwd = signal<boolean>(false);

  settingsForm = this.fb.group({
    company_name: ['Geetam Traders'],
    phone: ['+91 98290 00000'],
    email: ['info@geetamtraders.com'],
    gem_vendor_id: ['GEM-OEM-GT-903819'],
    msme_reg_no: ['UDYAM-RJ-14-0029182'],
    iso_cert_no: ['ISO 9001:2015 Certified'],
    address: ['Geetam Traders Corporate House, Main Commercial Complex, Jaipur, Rajasthan - 302001'],
    hero_title: ['Trusted Government Supplier, Distributor & Dealer'],
    hero_subtitle: ['Delivering ISO-certified industrial electricals, office furniture, scientific lab apparatus, solar systems, and heavy hardware.']
  });

  pwdForm = this.fb.group({
    currentPassword: ['', Validators.required],
    newPassword: ['', [Validators.required, Validators.minLength(6)]]
  });

  ngOnInit() {
    this.settingService.getSiteSettings().subscribe({
      next: (res: any) => {
        if (res.success && res.settings) {
          this.settingsForm.patchValue(res.settings);
        }
      }
    });
  }

  onSaveSettings() {
    this.isSavingSettings.set(true);
    this.settingService.updateSiteSettings(this.settingsForm.value as any).subscribe({
      next: (res: any) => {
        this.isSavingSettings.set(false);
        if (res.success) {
          this.notificationService.success('Site settings saved successfully');
        }
      },
      error: () => this.isSavingSettings.set(false)
    });
  }

  onChangePassword() {
    if (this.pwdForm.invalid) {
      this.pwdForm.markAllAsTouched();
      return;
    }
    this.isChangingPwd.set(true);
    this.authService.changePassword(this.pwdForm.value as any).subscribe({
      next: (res: any) => {
        this.isChangingPwd.set(false);
        if (res.success) {
          this.notificationService.success('Admin password updated successfully');
          this.pwdForm.reset();
        } else {
          this.notificationService.error(res.message || 'Password update failed');
        }
      },
      error: (err: any) => {
        this.isChangingPwd.set(false);
        this.notificationService.error(err.error?.message || 'Incorrect current password');
      }
    });
  }
}
