import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Dealer, DealerApplication } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class DealerService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}`;

  getDealers(filters: { state?: string; city?: string; dealer_type?: string; search?: string; admin?: boolean } = {}): Observable<any> {
    let params = new HttpParams();
    if (filters.state) params = params.set('state', filters.state);
    if (filters.city) params = params.set('city', filters.city);
    if (filters.dealer_type) params = params.set('dealer_type', filters.dealer_type);
    if (filters.search) params = params.set('search', filters.search);
    if (filters.admin) params = params.set('admin', 'true');

    return this.http.get<any>(`${this.apiUrl}/dealers`, { params });
  }

  createDealer(formData: FormData): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/dealers`, formData);
  }

  updateDealer(id: number, formData: FormData): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/dealers/${id}`, formData);
  }

  deleteDealer(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/dealers/${id}`);
  }

  // Dealer Applications
  submitDealerApplication(data: Partial<DealerApplication>): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/dealer-applications`, data);
  }

  getDealerApplications(status?: string): Observable<{ success: boolean; data: DealerApplication[] }> {
    let params = new HttpParams();
    if (status) params = params.set('status', status);
    return this.http.get<{ success: boolean; data: DealerApplication[] }>(`${this.apiUrl}/dealer-applications`, { params });
  }

  updateDealerAppStatus(id: number, status: string): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/dealer-applications/${id}/status`, { status });
  }

  deleteDealerApp(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/dealer-applications/${id}`);
  }
}
