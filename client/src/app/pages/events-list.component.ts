import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../services/api.service';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <h2 class="section-title">Upcoming Events</h2>
    <ng-container *ngIf="events?.length; else empty">
      <div class="grid">
        <article class="card" *ngFor="let e of events">
          <div class="row">
            <h3 class="m0">{{ e.title }}</h3>
            <span class="badge">#{{ e.code || (e.id | slice:0:6) }}</span>
          </div>
          <p class="meta mt8">
            {{ e.startAt | date:'medium' }} • Venue: {{ e.venue?.name || '-' }}
          </p>
          <div class="mt12">
            <a class="btn link" [routerLink]="['/events', e.id]">View details →</a>
          </div>
        </article>
      </div>
    </ng-container>
    <ng-template #empty>
      <div class="card">
        <h3 class="m0">No events yet</h3>
        <p class="meta mt8">Use the API to create your first event and ticket types.</p>
      </div>
    </ng-template>
  `,
})
export class EventsListComponent implements OnInit {
  api = inject(ApiService);
  events: any[] = [];
  ngOnInit(){ this.api.getEvents().subscribe(x => this.events = x); }
}
