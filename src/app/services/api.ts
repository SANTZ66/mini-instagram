import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  // Usa environment.apiUrl y permite override guardado en localStorage.
  private baseUrl = localStorage.getItem('apiUrl') || environment.apiUrl;

  private token: string | null = null;

  constructor(private http: HttpClient) {}

  // ---------- CONFIG BASE URL ----------

  setApiUrl(url: string) {
    this.baseUrl = url;
    localStorage.setItem('apiUrl', url);
  }

  getApiUrl() {
    return this.baseUrl;
  }

  // ---------- MANEJO TOKEN ----------

  setToken(token: string) {
    this.token = token;
    localStorage.setItem('token', token);
  }

  loadToken() {
    this.token = localStorage.getItem('token');
  }

  private getAuthHeaders() {
    if (!this.token) this.loadToken();
    return {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${this.token}`
      })
    };
  }

  // ---------- AUTH ----------

  login(data: { email: string; password: string }): Observable<any> {
    return this.http.post(`${this.baseUrl}/login`, data);
  }

  register(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/register`, data);
  }

  me(): Observable<any> {
    return this.http.get(`${this.baseUrl}/me`, this.getAuthHeaders());
  }

  logout(): Observable<any> {
    return this.http.post(`${this.baseUrl}/logout`, {}, this.getAuthHeaders());
  }

  // ---------- POSTS ----------

  getPosts(): Observable<any> {
    return this.http.get(`${this.baseUrl}/posts`, this.getAuthHeaders());
  }

  createPost(formData: FormData): Observable<any> {
    return this.http.post(`${this.baseUrl}/posts`, formData, this.getAuthHeaders());
  }
}
