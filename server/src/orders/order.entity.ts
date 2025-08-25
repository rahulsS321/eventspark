import { Column, CreateDateColumn, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Event } from '../events/event.entity';
import { OrderItem } from './order-item.entity';

export type OrderStatus = 'pending' | 'paid' | 'cancelled';

@Entity()
export class Order {
  @PrimaryGeneratedColumn('uuid') id!: string;
  @ManyToOne(() => Event, { eager: true }) event!: Event;
  @Column() eventId!: string;
  @Column() buyerName!: string;
  @Column() buyerEmail!: string;
  @Column({ default: 'pending' }) status!: OrderStatus;
  @Column({ unique: true }) code!: string;
  @Column('integer') total!: number;
  @OneToMany(() => OrderItem, (i) => i.order, { cascade: true, eager: true }) items!: OrderItem[];
  @Column({ type: 'datetime', nullable: true }) checkedInAt?: Date;
  @CreateDateColumn() createdAt!: Date;
  @UpdateDateColumn() updatedAt!: Date;
}
