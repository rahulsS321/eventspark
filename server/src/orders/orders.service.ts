import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Order } from './order.entity';
import { OrderItem } from './order-item.entity';
import { CreateOrderDto } from './dto.create-order.dto';
import { TicketsService } from '../tickets/tickets.service';
import { EventsService } from '../events/events.service';

function code() { return Math.random().toString(36).slice(2, 10).toUpperCase(); }

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order) private orders: Repository<Order>,
    @InjectRepository(OrderItem) private items: Repository<OrderItem>,
    private tickets: TicketsService,
    private events: EventsService,
    private ds: DataSource,
  ) {}

  listByEvent(eventId: string) { return this.orders.find({ where: { eventId }, order: { createdAt: 'DESC' } }); }
  byId(id: string) { return this.orders.findOne({ where: { id } }); }

  async create(dto: CreateOrderDto) {
    const event = await this.events.byId(dto.eventId);
    const ttypes = await this.tickets.list(dto.eventId);
    const map = new Map(ttypes.map(t => [t.id, t]));

    return this.ds.transaction(async (manager) => {
      let total = 0;
      for (const it of dto.items) {
        const t = map.get(it.ticketTypeId);
        if (!t) throw new BadRequestException('Unknown ticket type');
        if (it.quantity < 1) throw new BadRequestException('Invalid quantity');
        total += it.quantity * t.price;
      }

      for (const it of dto.items) {
        const t = map.get(it.ticketTypeId)!;
        const sold = await manager.getRepository(OrderItem)
          .createQueryBuilder('oi')
          .leftJoin('oi.order', 'o')
          .where('o.eventId = :eventId', { eventId: dto.eventId })
          .andWhere('oi.ticketTypeId = :tt', { tt: it.ticketTypeId })
          .andWhere("o.status IN ('pending','paid')")
          .select('COALESCE(SUM(oi.quantity),0)', 'qty')
          .getRawOne();
        const already = Number(sold.qty || 0);
        if (already + it.quantity > t.quota) {
          throw new BadRequestException(`Quota exceeded for ${t.name}`);
        }
      }

      const o = manager.getRepository(Order).create({
        eventId: dto.eventId, buyerName: dto.buyerName, buyerEmail: dto.buyerEmail,
        status: 'pending', code: code(), total,
      });
      const saved = await manager.getRepository(Order).save(o);

      for (const it of dto.items) {
        const t = map.get(it.ticketTypeId)!;
        const oi = manager.getRepository(OrderItem).create({
          orderId: saved.id, ticketTypeId: it.ticketTypeId, quantity: it.quantity, unitPrice: t.price,
        });
        await manager.getRepository(OrderItem).save(oi);
      }
      return saved;
    });
  }

  async markPaid(id: string) {
    const o = await this.byId(id); if (!o) throw new NotFoundException('Order not found');
    o.status = 'paid';
    return this.orders.save(o);
  }

  async checkin(id: string) {
    const o = await this.byId(id); if (!o) throw new NotFoundException('Order not found');
    if (o.status !== 'paid') throw new BadRequestException('Only paid orders can be checked in');
    if (o.checkedInAt) return o;
    o.checkedInAt = new Date();
    return this.orders.save(o);
  }
}
