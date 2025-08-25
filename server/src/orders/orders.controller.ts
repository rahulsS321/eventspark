import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto.create-order.dto';

@Controller('orders')
export class OrdersController {
  constructor(private readonly svc: OrdersService) {}

  @Get() list(@Query('eventId') eventId: string) { return this.svc.listByEvent(eventId); }
  @Get(':id') get(@Param('id') id: string) { return this.svc.byId(id); }
  @Post() create(@Body() dto: CreateOrderDto) { return this.svc.create(dto); }
  @Post(':id/pay') pay(@Param('id') id: string) { return this.svc.markPaid(id); }
  @Post(':id/checkin') checkin(@Param('id') id: string) { return this.svc.checkin(id); }
}
