import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Product, ProductCategory } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}`;

  getProducts(filters: { category?: string; search?: string; featured?: boolean; page?: number; limit?: number; admin?: boolean } = {}): Observable<any> {
    let params = new HttpParams();
    if (filters.category) params = params.set('category', filters.category);
    if (filters.search) params = params.set('search', filters.search);
    if (filters.featured) params = params.set('featured', 'true');
    if (filters.page) params = params.set('page', filters.page.toString());
    if (filters.limit) params = params.set('limit', filters.limit.toString());
    if (filters.admin) params = params.set('admin', 'true');

    return this.http.get<any>(`${this.apiUrl}/products`, { params });
  }

  getProductBySlug(slug: string): Observable<{ success: boolean; data: Product }> {
    return this.http.get<{ success: boolean; data: Product }>(`${this.apiUrl}/products/${slug}`);
  }

  createProduct(formData: FormData): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/products`, formData);
  }

  updateProduct(id: number, formData: FormData): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/products/${id}`, formData);
  }

  deleteProduct(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/products/${id}`);
  }

  toggleFeatured(id: number): Observable<any> {
    return this.http.patch<any>(`${this.apiUrl}/products/${id}/featured`, {});
  }

  toggleStatus(id: number): Observable<any> {
    return this.http.patch<any>(`${this.apiUrl}/products/${id}/status`, {});
  }

  // Categories
  getCategories(admin = false): Observable<{ success: boolean; data: ProductCategory[] }> {
    return this.http.get<{ success: boolean; data: ProductCategory[] }>(`${this.apiUrl}/categories`, {
      params: { admin: admin ? 'true' : 'false' }
    });
  }

  createCategory(formData: FormData): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/categories`, formData);
  }

  updateCategory(id: number, formData: FormData): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/categories/${id}`, formData);
  }

  deleteCategory(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/categories/${id}`);
  }
}
