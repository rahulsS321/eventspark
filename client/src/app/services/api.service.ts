import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

const API = '/api';

@Injectable({ providedIn: 'root' })
export class ApiService {
  http = inject(HttpClient);

  // public endpoints
  getEvents() { return this.http.get<any[]>(`${API}/events`); }
  getEvent(id: string) { return this.http.get<any>(`${API}/events/${id}`); }
  getTickets(eventId: string) { return this.http.get<any[]>(`${API}/events/${eventId}/tickets`); }
  createOrder(dto: any) { return this.http.post<any>(`${API}/orders`, dto); }
  payOrder(id: string) { return this.http.post<any>(`${API}/orders/${id}/pay`, {}); }

  // auth
  login(body: { username: string; password: string }) { return this.http.post<any>(`${API}/auth/login`, body); }

  // admin helpers
  private authHeaders() {
    const t = localStorage.getItem('es_token');
    return t ? { headers: new HttpHeaders({ 'Authorization': `Bearer ${t}` }) } : {};
    }
  adminCreateVenue(dto: any) { return this.http.post<any>(`${API}/admin/venues`, dto, this.authHeaders()); }
  adminCreateEvent(dto: any) { return this.http.post<any>(`${API}/admin/events`, dto, this.authHeaders()); }
  adminAddTicket(eventId: string, dto: any) { return this.http.post<any>(`${API}/admin/events/${eventId}/tickets`, dto, this.authHeaders()); }
}
