import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2 class="section-title">Admin Dashboard</h2>
    <div class="grid" style="grid-template-columns: 1fr 1fr; gap:20px">
      <!-- Create Venue -->
      <section class="card">
        <h3 class="m0">Create Venue</h3>
        <form class="form mt12" (ngSubmit)="createVenue()">
          <div class="field"><label>Name</label><input class="input" [(ngModel)]="venue.name" name="v_name" required /></div>
          <div class="field"><label>Address</label><input class="input" [(ngModel)]="venue.address" name="v_address" /></div>
          <div class="field"><label>Capacity</label><input class="input" type="number" min="0" [(ngModel)]="venue.capacity" name="v_capacity" required /></div>
          <button class="btn primary" type="submit">Create Venue</button>
          <p class="small mt8" *ngIf="venueMsg">{{venueMsg}}</p>
        </form>
      </section>

      <!-- Create Event -->
      <section class="card">
        <h3 class="m0">Create Event</h3>
        <form class="form mt12" (ngSubmit)="createEvent()">
          <div class="field"><label>Title</label><input class="input" [(ngModel)]="event.title" name="e_title" required /></div>
          <div class="field"><label>Description</label><input class="input" [(ngModel)]="event.description" name="e_desc" /></div>
          <div class="field"><label>Start (ISO)</label><input class="input" [(ngModel)]="event.startAt" name="e_start" placeholder="2025-09-10T18:00:00.000Z" required /></div>
          <div class="field"><label>Venue ID</label><input class="input" [(ngModel)]="event.venueId" name="e_venue" required /></div>
          <div class="field"><label>Capacity</label><input class="input" type="number" min="0" [(ngModel)]="event.capacity" name="e_capacity" required /></div>
          <button class="btn primary" type="submit">Create Event</button>
          <p class="small mt8" *ngIf="eventMsg">{{eventMsg}}</p>
        </form>
      </section>

      <!-- Add Ticket Type -->
      <section class="card">
        <h3 class="m0">Add Ticket Type</h3>
        <form class="form mt12" (ngSubmit)="addTicket()">
          <div class="field"><label>Event ID</label><input class="input" [(ngModel)]="ticket.eventId" name="t_event" required /></div>
          <div class="field"><label>Name</label><input class="input" [(ngModel)]="ticket.name" name="t_name" required /></div>
          <div class="field"><label>Price (paise)</label><input class="input" type="number" min="0" [(ngModel)]="ticket.price" name="t_price" required /></div>
          <div class="field"><label>Quota</label><input class="input" type="number" min="0" [(ngModel)]="ticket.quota" name="t_quota" required /></div>
          <button class="btn primary" type="submit">Add Ticket</button>
          <p class="small mt8" *ngIf="ticketMsg">{{ticketMsg}}</p>
        </form>
      </section>
    </div>
  `,
})
export class AdminDashboardComponent {
  api = inject(ApiService);

  venue:any = { name:'', address:'', capacity:0 }; venueMsg='';
  event:any = { title:'', description:'', startAt:'', venueId:'', capacity:0 }; eventMsg='';
  ticket:any = { eventId:'', name:'', price:0, quota:0 }; ticketMsg='';

  createVenue(){
    this.venueMsg='';
    this.api.adminCreateVenue(this.venue).subscribe({
      next: (v) => this.venueMsg = 'Venue created: ' + v.id,
      error: (e) => this.venueMsg = e?.error?.message || 'Failed'
    });
  }
  createEvent(){
    this.eventMsg='';
    this.api.adminCreateEvent(this.event).subscribe({
      next: (v) => this.eventMsg = 'Event created: ' + v.id,
      error: (e) => this.eventMsg = e?.error?.message || 'Failed'
    });
  }
  addTicket(){
    this.ticketMsg='';
    const { eventId, ...rest } = this.ticket;
    this.api.adminAddTicket(eventId, rest).subscribe({
      next: (v) => this.ticketMsg = 'Ticket created: ' + v.id,
      error: (e) => this.ticketMsg = e?.error?.message || 'Failed'
    });
  }
}
