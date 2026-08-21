import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Certification } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class CertificationService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/certifications`;

  getCertifications(admin = false): Observable<{ success: boolean; data: Certification[] }> {
    return this.http.get<{ success: boolean; data: Certification[] }>(this.apiUrl, {
      params: { admin: admin ? 'true' : 'false' }
    });
  }

  createCertification(formData: FormData): Observable<any> {
    return this.http.post<any>(this.apiUrl, formData);
  }

  updateCertification(id: number, formData: FormData): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, formData);
  }

  deleteCertification(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}
