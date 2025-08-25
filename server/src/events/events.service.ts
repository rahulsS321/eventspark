import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Event } from './event.entity';
import { CreateEventDto } from './dto.create-event.dto';

@Injectable()
export class EventsService {
  constructor(@InjectRepository(Event) private repo: Repository<Event>) {}
  list() { return this.repo.find({ order: { startAt: 'ASC' } }); }
  async byId(id: string) {
    const e = await this.repo.findOne({ where: { id } });
    if (!e) throw new NotFoundException('Event not found');
    return e;
  }
  create(dto: CreateEventDto) { return this.repo.save(this.repo.create({ ...dto })); }
}
