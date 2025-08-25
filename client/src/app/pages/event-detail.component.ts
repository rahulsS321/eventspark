import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { ApiService } from '../services/api.service';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <ng-container *ngIf="event">
      <div class="row">
        <h2 class="m0">{{ event.title }}</h2>
        <span class="chip">Event</span>
      </div>

      <p class="meta mt8" *ngIf="event.description">{{ event.description }}</p>

      <div class="grid mt16" style="gap:20px">
        <section class="card">
          <h3 class="m0">Details</h3>
          <table class="table mt12">
            <tr><th style="width:140px">When</th><td>{{ event.startAt | date:'medium' }}</td></tr>
            <tr><th>Where</th><td>{{ event.venue?.name || '-' }}</td></tr>
          </table>
        </section>

        <section class="card">
          <h3 class="m0">Tickets</h3>
          <ul class="mt12" style="list-style:none; padding:0; margin:0">
            <li *ngFor="let t of tickets" class="row" style="justify-content:space-between; padding:8px 0; border-bottom:1px solid #eef2f7">
              <div><strong>{{ t.name }}</strong> <span class="meta">— ₹{{ (t.price/100) | number:'1.2-2' }}</span></div>
              <div class="meta">{{ t.quota }} left</div>
            </li>
          </ul>
          <div class="mt12">
            <a class="btn primary" [routerLink]="['/events', event.id, 'checkout']">Checkout</a>
          </div>
        </section>
      </div>

      <div class="mt20">
        <a class="btn link" routerLink="/">&larr; Back to events</a>
      </div>
    </ng-container>
  `,
})
export class EventDetailComponent implements OnInit {
  api = inject(ApiService);
  route = inject(ActivatedRoute);
  event: any; tickets: any[] = [];
  ngOnInit(){
    const id = this.route.snapshot.paramMap.get('id')!;
    this.api.getEvent(id).subscribe(e => this.event = e);
    this.api.getTickets(id).subscribe(t => this.tickets = t);
  }
}
