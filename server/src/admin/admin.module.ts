import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Venue } from '../venues/venue.entity';
import { Event } from '../events/event.entity';
import { TicketType } from '../tickets/ticket-type.entity';
import { AdminController } from './admin.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Venue, Event, TicketType])],
  controllers: [AdminController],
})
export class AdminModule {}
