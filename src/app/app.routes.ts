import { Routes } from '@angular/router';
import { adminGuard } from './core/guards/admin.guard';

export const routes: Routes = [
  // Public Pages
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then(m => m.HomeComponent)
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about').then(m => m.AboutComponent)
  },
  {
    path: 'products',
    loadComponent: () => import('./pages/products/products').then(m => m.ProductsComponent)
  },
  {
    path: 'products/:slug',
    loadComponent: () => import('./pages/product-details/product-details').then(m => m.ProductDetailsComponent)
  },
  {
    path: 'product-categories',
    loadComponent: () => import('./pages/product-categories/product-categories').then(m => m.ProductCategoriesComponent)
  },
  {
    path: 'dealers',
    loadComponent: () => import('./pages/dealers/dealers').then(m => m.DealersComponent)
  },
  {
    path: 'government-supply',
    loadComponent: () => import('./pages/government-supply/government-supply').then(m => m.GovernmentSupplyComponent)
  },
  {
    path: 'certifications',
    loadComponent: () => import('./pages/certifications/certifications').then(m => m.CertificationsComponent)
  },
  {
    path: 'msme',
    loadComponent: () => import('./pages/msme/msme').then(m => m.MsmeComponent)
  },
  {
    path: 'iso',
    loadComponent: () => import('./pages/iso/iso').then(m => m.IsoComponent)
  },
  {
    path: 'gem',
    loadComponent: () => import('./pages/gem/gem').then(m => m.GemComponent)
  },
  {
    path: 'gallery',
    loadComponent: () => import('./pages/gallery/gallery').then(m => m.GalleryComponent)
  },
  {
    path: 'industries',
    loadComponent: () => import('./pages/industries/industries').then(m => m.IndustriesComponent)
  },
  {
    path: 'become-a-dealer',
    loadComponent: () => import('./pages/become-a-dealer/become-a-dealer').then(m => m.BecomeADealerComponent)
  },
  {
    path: 'enquiry',
    loadComponent: () => import('./pages/enquiry/enquiry').then(m => m.EnquiryComponent)
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact').then(m => m.ContactComponent)
  },
  {
    path: 'privacy-policy',
    loadComponent: () => import('./pages/privacy-policy/privacy-policy').then(m => m.PrivacyPolicyComponent)
  },
  {
    path: 'terms-and-conditions',
    loadComponent: () => import('./pages/terms-and-conditions/terms-and-conditions').then(m => m.TermsAndConditionsComponent)
  },

  // Admin Routes
  {
    path: 'admin/login',
    loadComponent: () => import('./admin/login/admin-login').then(m => m.AdminLoginComponent)
  },
  {
    path: 'admin',
    loadComponent: () => import('./admin/layout/admin-layout').then(m => m.AdminLayoutComponent),
    canActivate: [adminGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () => import('./admin/dashboard/admin-dashboard').then(m => m.AdminDashboardComponent)
      },
      {
        path: 'products',
        loadComponent: () => import('./admin/products/admin-products').then(m => m.AdminProductsComponent)
      },
      {
        path: 'categories',
        loadComponent: () => import('./admin/categories/admin-categories').then(m => m.AdminCategoriesComponent)
      },
      {
        path: 'dealers',
        loadComponent: () => import('./admin/dealers/admin-dealers').then(m => m.AdminDealersComponent)
      },
      {
        path: 'certifications',
        loadComponent: () => import('./admin/certifications/admin-certifications').then(m => m.AdminCertificationsComponent)
      },
      {
        path: 'gallery',
        loadComponent: () => import('./admin/gallery/admin-gallery').then(m => m.AdminGalleryComponent)
      },
      {
        path: 'enquiries',
        loadComponent: () => import('./admin/enquiries/admin-enquiries').then(m => m.AdminEnquiriesComponent)
      },
      {
        path: 'dealer-applications',
        loadComponent: () => import('./admin/dealer-apps/admin-dealer-apps').then(m => m.AdminDealerAppsComponent)
      },
      {
        path: 'contact-messages',
        loadComponent: () => import('./admin/contact-messages/admin-contact-messages').then(m => m.AdminContactMessagesComponent)
      },
      {
        path: 'settings',
        loadComponent: () => import('./admin/settings/admin-settings').then(m => m.AdminSettingsComponent)
      }
    ]
  },

  { path: '**', redirectTo: '' }
];
