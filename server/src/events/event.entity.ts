import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Venue } from '../venues/venue.entity';
import { TicketType } from '../tickets/ticket-type.entity';

@Entity()
export class Event {
  @PrimaryGeneratedColumn('uuid') id!: string;
  @Column() title!: string;
  @Column({ type: 'text', nullable: true }) description?: string;
  @Column({ type: 'datetime' }) startAt!: Date;
  @Column({ type: 'datetime', nullable: true }) endAt?: Date;
  @ManyToOne(() => Venue, v => v.events, { eager: true }) venue!: Venue;
  @Column() venueId!: string;
  @Column({ default: 0 }) capacity!: number;
  @OneToMany(() => TicketType, t => t.event) ticketTypes!: TicketType[];
}
