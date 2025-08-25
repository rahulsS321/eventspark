import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink],
  template: `
    <header class="app-header">
      <div class="header-inner">
        <div class="brand">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="#8ab4ff" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7l3-7z"/>
          </svg>
          <h1>EventSpark</h1>
          <span class="brand-badge">demo</span>
        </div>
        <nav class="nav">
          <a routerLink="/">Events</a>
          <a routerLink="/admin" *ngIf="role==='admin'">Admin</a>
          <a routerLink="/login" *ngIf="!token">Login</a>
          <button class="btn" *ngIf="token" (click)="logout()" style="margin-left:10px">Logout ({{user}})</button>
        </nav>
      </div>
    </header>
    <main class="container">
      <router-outlet />
    </main>
  `,
})
export class AppComponent {
  get token(){ return localStorage.getItem('es_token'); }
  get role(){ return localStorage.getItem('es_role') || 'guest'; }
  get user(){ return localStorage.getItem('es_user') || ''; }
  logout(){
    localStorage.removeItem('es_token');
    localStorage.removeItem('es_role');
    localStorage.removeItem('es_user');
    location.href = '/';
  }
}
