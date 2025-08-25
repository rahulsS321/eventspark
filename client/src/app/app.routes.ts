import { Routes } from '@angular/router';
import { EventsListComponent } from './pages/events-list.component';
import { EventDetailComponent } from './pages/event-detail.component';
import { CheckoutComponent } from './pages/checkout.component';
import { LoginComponent } from './pages/login.component';
import { AdminDashboardComponent } from './pages/admin-dashboard.component';
import { adminGuard } from './guards/admin.guard';

export const routes: Routes = [
  { path: '', component: EventsListComponent },
  { path: 'events/:id', component: EventDetailComponent },
  { path: 'events/:id/checkout', component: CheckoutComponent },
  { path: 'login', component: LoginComponent },
  { path: 'admin', component: AdminDashboardComponent, canActivate: [adminGuard] },
  { path: '**', redirectTo: '' }
];
