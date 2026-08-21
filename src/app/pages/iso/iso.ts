import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-iso',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="bg-gt-dark text-white py-5 text-center">
      <div class="container-xl py-2">
        <span class="badge badge-iso px-3 py-1 mb-2">Quality Standards Compliance</span>
        <h1 class="display-5 fw-extrabold text-white">ISO 9001:2015 Certification</h1>
        <p class="text-white-50">Quality Management Systems for Procurement, Sourcing & Logistics Execution</p>
      </div>
    </div>

    <section class="py-5 bg-white">
      <div class="container-xl">
        <div class="row align-items-center g-5">
          <div class="col-lg-6">
            <h2 class="fw-extrabold text-gt-primary mb-3">Our Quality Assurance Policy</h2>
            <p class="text-muted" style="line-height: 1.8;">
              Geetam Traders is certified under <strong>ISO 9001:2015 International Standards</strong>. Every product supplied across electrical switchgears, lab instruments, furniture, and solar systems undergoes stringent 5-point quality inspection.
            </p>
            <div class="bg-light p-4 rounded-3 border mb-4">
              <h5 class="fw-bold text-gt-primary mb-2">5-Point ISO Inspection Checklist:</h5>
              <ol class="mb-0 text-muted small">
                <li class="mb-1">Raw material & factory origin audit</li>
                <li class="mb-1">Dimensional & electrical rating verification</li>
                <li class="mb-1">Pre-dispatch packaging & transit safety inspection</li>
                <li class="mb-1">Batch test certification & NABL lab report matching</li>
                <li class="mb-1">On-site delivery & customer acceptance sign-off</li>
              </ol>
            </div>
            <a routerLink="/certifications" class="btn btn-gt-primary px-4 py-2">View All Certifications</a>
          </div>
          <div class="col-lg-6 text-center">
            <img src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80" alt="ISO Quality Assurance" class="img-fluid rounded-4 shadow border">
          </div>
        </div>
      </div>
    </section>
  `
})
export class IsoComponent implements OnInit {
  private seoService = inject(SeoService);
  ngOnInit() {
    this.seoService.setPageSeo('ISO 9001:2015 Certification - Geetam Traders', 'Discover Geetam Traders ISO quality assurance policies and inspection standards.');
  }
}
