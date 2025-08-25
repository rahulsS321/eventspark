import { Body, Controller, Get, Post } from '@nestjs/common';
import { VenuesService } from './venues.service';
import { CreateVenueDto } from './dto.create-venue.dto';

@Controller('venues')
export class VenuesController {
  constructor(private readonly svc: VenuesService) {}
  @Get() list() { return this.svc.list(); }
  @Post() create(@Body() dto: CreateVenueDto) { return this.svc.create(dto); }
}
