import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Order } from './order.entity';

@Entity()
export class OrderItem {
  @PrimaryGeneratedColumn('uuid') id!: string;
  @ManyToOne(() => Order, (o) => o.items) order!: Order;
  @Column() orderId!: string;
  @Column() ticketTypeId!: string;
  @Column('integer') quantity!: number;
  @Column('integer') unitPrice!: number;
}
