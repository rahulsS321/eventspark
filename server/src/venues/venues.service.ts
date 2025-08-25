import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Venue } from './venue.entity';
import { CreateVenueDto } from './dto.create-venue.dto';

@Injectable()
export class VenuesService {
  constructor(@InjectRepository(Venue) private repo: Repository<Venue>) {}
  list() { return this.repo.find(); }
  create(dto: CreateVenueDto) { return this.repo.save(this.repo.create(dto)); }
}
