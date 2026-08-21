import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CertificationService } from '../../core/services/certification.service';
import { SeoService } from '../../core/services/seo.service';
import { Certification } from '../../core/models/models';

@Component({
  selector: 'app-certifications',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './certifications.html'
})
export class CertificationsComponent implements OnInit {
  private certificationService = inject(CertificationService);
  private seoService = inject(SeoService);

  readonly certifications = signal<Certification[]>([]);
  readonly isLoading = signal<boolean>(true);

  ngOnInit() {
    this.seoService.setPageSeo(
      'Authorities & Certifications - MSME, ISO, GeM',
      'View Geetam Traders official accreditation certificates including MSME Udyam, ISO 9001:2015, GeM OEM Registration, and BIS compliance.'
    );

    this.certificationService.getCertifications().subscribe({
      next: (res) => {
        if (res.success) this.certifications.set(res.data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }
}
