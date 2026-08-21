import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { GalleryItem } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class GalleryService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/gallery`;

  getGalleryItems(category?: string, admin = false): Observable<{ success: boolean; data: GalleryItem[]; categories: string[] }> {
    let params = new HttpParams();
    if (category) params = params.set('category', category);
    if (admin) params = params.set('admin', 'true');

    return this.http.get<{ success: boolean; data: GalleryItem[]; categories: string[] }>(this.apiUrl, { params });
  }

  createGalleryItem(formData: FormData): Observable<any> {
    return this.http.post<any>(this.apiUrl, formData);
  }

  updateGalleryItem(id: number, formData: FormData): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, formData);
  }

  deleteGalleryItem(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}
