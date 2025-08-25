import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

const API = '/api';
const TK = 'es_token'; const RL = 'es_role'; const UN = 'es_user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  http = inject(HttpClient);
  router = inject(Router);

  login(username: string, password: string) {
    return this.http.post<any>(`${API}/auth/login`, { username, password });
  }
  saveAuth(res: { token: string; role: string; username: string }) {
    localStorage.setItem(TK, res.token);
    localStorage.setItem(RL, res.role);
    localStorage.setItem(UN, res.username);
  }
  logout() {
    localStorage.removeItem(TK);
    localStorage.removeItem(RL);
    localStorage.removeItem(UN);
    this.router.navigateByUrl('/');
  }
  token() { return localStorage.getItem(TK) || ''; }
  role() { return localStorage.getItem(RL) || 'guest'; }
  isAdmin() { return this.role() === 'admin'; }
  isLoggedIn() { return !!this.token(); }
  username() { return localStorage.getItem(UN) || ''; }
}
