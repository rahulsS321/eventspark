import { Component, OnInit, inject, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../services/api.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2 class="section-title">Checkout</h2>
    <div class="grid grid-cols-2">
      <!-- Left: form -->
      <section class="card">
        <form class="form" (ngSubmit)="place()">
          <div class="row" style="gap:12px">
            <div class="field" style="flex:1">
              <label>Full name</label>
              <input class="input" [(ngModel)]="name" name="name" required placeholder="Rahul Sharma"/>
            </div>
            <div class="field" style="flex:1">
              <label>Email</label>
              <input class="input" [(ngModel)]="email" name="email" type="email" required placeholder="rahul@example.com"/>
            </div>
          </div>

          <div class="field">
            <label>Select tickets</label>
            <table class="table">
              <thead><tr><th>Type</th><th>Price</th><th>Qty</th><th>Subtotal</th></tr></thead>
              <tbody>
                <tr *ngFor="let t of tickets">
                  <td>{{t.name}}</td>
                  <td>₹{{ (t.price/100) | number:'1.2-2' }}</td>
                  <td><input class="input" style="max-width:90px" type="number" min="0"
                             [(ngModel)]="qty[t.id]" name="q_{{t.id}}" (ngModelChange)="calc()" /></td>
                  <td>₹{{ ((t.price * (qty[t.id]||0))/100) | number:'1.2-2' }}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="row" style="justify-content:space-between">
            <div class="meta">You can pay or simulate payment after placing the order.</div>
            <button class="btn primary" type="submit">Place Order</button>
          </div>
        </form>
      </section>

      <!-- Right: summary -->
      <aside class="card">
        <h3 class="m0">Order Summary</h3>
        <div class="mt12">
          <div class="row" style="justify-content:space-between">
            <span>Estimated total</span>
            <strong>₹{{ (estimatedTotal()/100) | number:'1.2-2' }}</strong>
          </div>
          <p class="small mt8">Final total is calculated by the server when the order is created.</p>
        </div>

        <div *ngIf="order" class="mt16">
          <div class="row" style="justify-content:space-between"><span>Order</span><span class="badge">{{order.code}}</span></div>
          <div class="row mt8" style="justify-content:space-between"><span>Status</span><strong>{{order.status}}</strong></div>
          <div class="row mt8" style="justify-content:space-between"><span>Total</span><strong>₹{{ (order.total/100) | number:'1.2-2' }}</strong></div>
          <div class="mt12">
            <button class="btn primary" (click)="pay()">Simulate Payment</button>
          </div>
        </div>
      </aside>
    </div>
  `,
})
export class CheckoutComponent implements OnInit {
  api = inject(ApiService);
  route = inject(ActivatedRoute);
  eventId!: string;
  tickets: any[] = [];
  qty: Record<string, number> = {};
  name = ''; email = '';
  order: any;

  ngOnInit() {
    this.eventId = this.route.snapshot.paramMap.get('id')!;
    this.api.getTickets(this.eventId).subscribe(x => { this.tickets = x; x.forEach((t:any)=> this.qty[t.id]=0); this.calc(); });
  }

  calc() { /* trigger change detection via any bound property */ }

  estimatedTotal() {
    return this.tickets.reduce((sum, t:any) => sum + t.price * (this.qty[t.id] || 0), 0);
  }

  place() {
    const items = Object.entries(this.qty)
      .filter(([_,q]) => (q || 0) > 0)
      .map(([ticketTypeId,q]) => ({ ticketTypeId, quantity: Number(q) }));
    this.api.createOrder({ eventId: this.eventId, buyerName: this.name, buyerEmail: this.email, items })
      .subscribe(o => this.order = o);
  }

  pay() {
    if (!this.order) return;
    this.api.payOrder(this.order.id).subscribe(o => this.order = o);
  }
}
