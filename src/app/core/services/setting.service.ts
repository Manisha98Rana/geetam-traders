import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { DashboardStats, SiteSettings } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class SettingService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/settings`;

  getDashboardStats(): Observable<{ success: boolean; stats: DashboardStats }> {
    return this.http.get<{ success: boolean; stats: DashboardStats }>(`${this.apiUrl}/stats`);
  }

  getSiteSettings(): Observable<{ success: boolean; settings: SiteSettings }> {
    return this.http.get<{ success: boolean; settings: SiteSettings }>(this.apiUrl);
  }

  updateSiteSettings(settings: SiteSettings): Observable<any> {
    return this.http.post<any>(this.apiUrl, settings);
  }
}
