import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Event } from '../events/event.entity';

@Entity()
export class Venue {
  @PrimaryGeneratedColumn('uuid') id!: string;
  @Column() name!: string;
  @Column({ nullable: true }) address?: string;
  @Column({ default: 0 }) capacity!: number;
  @OneToMany(() => Event, e => e.venue) events!: Event[];
}
