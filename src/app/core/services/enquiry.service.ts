import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Enquiry, ContactMessage } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class EnquiryService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}`;

  // Quote / Product Enquiries
  submitEnquiry(data: Partial<Enquiry>): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/enquiries`, data);
  }

  getEnquiries(status?: string, page = 1): Observable<{ success: boolean; data: Enquiry[]; pagination: any }> {
    let params = new HttpParams().set('page', page.toString());
    if (status) params = params.set('status', status);

    return this.http.get<{ success: boolean; data: Enquiry[]; pagination: any }>(`${this.apiUrl}/enquiries`, { params });
  }

  updateEnquiryStatus(id: number, status: string): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/enquiries/${id}/status`, { status });
  }

  deleteEnquiry(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/enquiries/${id}`);
  }

  // Contact Messages
  submitContact(data: Partial<ContactMessage>): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/contact`, data);
  }

  getContactMessages(): Observable<{ success: boolean; data: ContactMessage[] }> {
    return this.http.get<{ success: boolean; data: ContactMessage[] }>(`${this.apiUrl}/contact`);
  }

  updateContactStatus(id: number, status: string): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/contact/${id}/status`, { status });
  }

  deleteContactMessage(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/contact/${id}`);
  }
}
