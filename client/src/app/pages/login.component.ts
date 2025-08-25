import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="card" style="max-width:420px; margin:40px auto">
      <h2 class="m0">Login</h2>
      <p class="meta mt8">Use <strong>admin/admin</strong> for admin access, or <strong>user/user</strong> for attendee.</p>
      <form class="form mt16" (ngSubmit)="submit()">
        <div class="field">
          <label>Username</label>
          <input class="input" [(ngModel)]="username" name="username" required placeholder="admin or user" />
        </div>
        <div class="field">
          <label>Password</label>
          <input class="input" type="password" [(ngModel)]="password" name="password" required placeholder="••••••" />
        </div>
        <button class="btn primary" type="submit">Sign in</button>
      </form>
      <p class="small mt12" *ngIf="error" style="color:#b91c1c">{{error}}</p>
    </div>
  `,
})
export class LoginComponent {
  auth = inject(AuthService);
  router = inject(Router);
  route = inject(ActivatedRoute);

  username = '';
  password = '';
  error = '';

  submit() {
    this.error = '';
    this.auth.login(this.username, this.password).subscribe({
      next: (res:any) => {
        this.auth.saveAuth(res);
        const redirect = this.route.snapshot.queryParamMap.get('redirect');
        if (res.role === 'admin') this.router.navigateByUrl(redirect || '/admin');
        else this.router.navigateByUrl('/');
      },
      error: (err) => this.error = err?.error?.message || 'Login failed',
    });
  }
}
