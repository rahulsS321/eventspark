import { Body, Controller, Param, Post, UseGuards } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Venue } from '../venues/venue.entity';
import { Event } from '../events/event.entity';
import { TicketType } from '../tickets/ticket-type.entity';
import { AuthGuard } from '../auth/auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@UseGuards(AuthGuard, RolesGuard)
@Roles('admin')
@Controller('admin')
export class AdminController {
  constructor(
    @InjectRepository(Venue) private venues: Repository<Venue>,
    @InjectRepository(Event) private events: Repository<Event>,
    @InjectRepository(TicketType) private tickets: Repository<TicketType>,
  ) {}

  @Post('venues')
  async createVenue(@Body() dto: { name: string; address?: string; capacity: number }) {
    const v = this.venues.create(dto);
    return this.venues.save(v);
  }

  @Post('events')
  async createEvent(@Body() dto: { title: string; description?: string; startAt: string; venueId: string; capacity: number }) {
    const e = this.events.create({ ...dto, startAt: new Date(dto.startAt) as any });
    return this.events.save(e);
  }

  @Post('events/:id/tickets')
  async addTicket(@Param('id') id: string, @Body() dto: { name: string; price: number; quota: number }) {
    const t = this.tickets.create({ ...dto, eventId: id });
    return this.tickets.save(t);
  }
}
