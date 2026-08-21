export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user';
  created_at?: string;
}

export interface ProductCategory {
  id: number;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  status: number;
  product_count?: number;
  created_at?: string;
  updated_at?: string;
}

export interface Product {
  id: number;
  category_id: number;
  category_name?: string;
  category_slug?: string;
  name: string;
  slug: string;
  short_description: string;
  full_description: string;
  specifications: string;
  features: string;
  main_image: string;
  featured: number;
  status: number;
  images?: ProductImage[];
  relatedProducts?: Product[];
  created_at?: string;
  updated_at?: string;
}

export interface ProductImage {
  id: number;
  product_id: number;
  image_path: string;
  sort_order: number;
}

export interface Dealer {
  id: number;
  name: string;
  company_name: string;
  dealer_type: string;
  logo?: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  email: string;
  website?: string;
  description?: string;
  status: number;
  created_at?: string;
  updated_at?: string;
}

export interface Certification {
  id: number;
  name: string;
  certificate_number: string;
  description?: string;
  certificate_image?: string;
  issued_date?: string;
  status: number;
  created_at?: string;
  updated_at?: string;
}

export interface GalleryItem {
  id: number;
  title: string;
  category: string;
  description?: string;
  image_path: string;
  status: number;
  created_at?: string;
  updated_at?: string;
}

export interface Enquiry {
  id: number;
  name: string;
  company?: string;
  phone: string;
  email: string;
  product_name?: string;
  quantity?: string;
  message: string;
  status: 'New' | 'Contacted' | 'In Progress' | 'Completed' | 'Rejected';
  created_at?: string;
  updated_at?: string;
}

export interface DealerApplication {
  id: number;
  name: string;
  company_name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  business_type: string;
  years_in_business: number;
  products_interested?: string;
  message?: string;
  status: 'Pending' | 'Under Review' | 'Approved' | 'Rejected';
  created_at?: string;
  updated_at?: string;
}

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: 'Unread' | 'Read' | 'Replied';
  created_at?: string;
  updated_at?: string;
}

export interface DashboardStats {
  totalProducts: number;
  totalCategories: number;
  totalDealers: number;
  totalCertifications: number;
  totalEnquiries: number;
  newEnquiries: number;
  totalContactMessages: number;
  totalDealerApps: number;
  pendingDealerApps: number;
}

export interface SiteSettings {
  [key: string]: string;
}
