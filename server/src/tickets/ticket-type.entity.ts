import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Event } from '../events/event.entity';

@Entity()
export class TicketType {
  @PrimaryGeneratedColumn('uuid') id!: string;
  @ManyToOne(() => Event, e => e.ticketTypes, { eager: true }) event!: Event;
  @Column() eventId!: string;
  @Column() name!: string;
  @Column('integer') price!: number; // cents
  @Column('integer') quota!: number;
}
