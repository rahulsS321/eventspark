import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TicketType } from './ticket-type.entity';

@Injectable()
export class TicketsService {
  constructor(@InjectRepository(TicketType) private repo: Repository<TicketType>) {}
  list(eventId: string) { return this.repo.find({ where: { eventId } }); }
  create(eventId: string, name: string, price: number, quota: number) {
    return this.repo.save(this.repo.create({ eventId, name, price, quota }));
  }
}
