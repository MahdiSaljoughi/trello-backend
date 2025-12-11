import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';
import { Card } from '../../cards/entities/card.entity';
import { Priority } from 'src/shared/enums';

@Entity('checklist_items')
@Index(['cardId', 'order'])
export class Checklist {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({
    type: 'enum',
    enum: Priority,
    default: Priority.MEDIUM,
  })
  priority: Priority;

  @Column({ default: false })
  isCompleted: boolean;

  @Column({ default: 0 })
  order: number;

  @Column({ nullable: true })
  dueDate: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Relations
  @ManyToOne(() => Card, (card) => card.checklist, { onDelete: 'CASCADE' })
  card: Card;

  @Column()
  @Index()
  cardId: string;
}
