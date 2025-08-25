import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Venue } from './venues/venue.entity';
import { Event } from './events/event.entity';
import { TicketType } from './tickets/ticket-type.entity';
import { Order } from './orders/order.entity';
import { OrderItem } from './orders/order-item.entity';
import { VenuesModule } from './venues/venues.module';
import { EventsModule } from './events/events.module';
import { TicketsModule } from './tickets/tickets.module';
import { OrdersModule } from './orders/orders.module';
import { AdminModule } from './admin/admin.module';
import { SimpleAuthModule } from './auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      ...(process.env.DB_HOST ? {
        type: 'postgres',
        host: process.env.DB_HOST,
        port: +(process.env.DB_PORT || 5432),
        username: process.env.DB_USER,
        password: process.env.DB_PASS,
        database: process.env.DB_NAME,
      } : {
        type: 'sqlite',
        database: 'dev.db',
      } as any),
      synchronize: true,
      entities: [Venue, Event, TicketType, Order, OrderItem],
    } as any),
    VenuesModule, EventsModule, TicketsModule, OrdersModule,
    AdminModule, SimpleAuthModule,
  ],
})
export class AppModule {}
