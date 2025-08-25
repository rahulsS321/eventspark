import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { TicketsService } from './tickets.service';
import { CreateTicketTypeDto } from './dto.create-ticket-type.dto';

@Controller('events/:eventId/tickets')
export class TicketsController {
  constructor(private readonly svc: TicketsService) {}
  @Get() list(@Param('eventId') eventId: string) { return this.svc.list(eventId); }
  @Post() create(@Param('eventId') eventId: string, @Body() dto: CreateTicketTypeDto) {
    return this.svc.create(eventId, dto.name, dto.price, dto.quota);
  }
}
