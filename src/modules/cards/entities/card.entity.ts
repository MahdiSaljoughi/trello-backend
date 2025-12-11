import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';
import { List } from '../../lists/entities/list.entity';
import { Checklist } from '../../checklist/entities/checklist.entity';
import { CardLabel } from '../../labels/entities/card-label.entity';
import { Priority } from 'src/shared/enums';

@Entity('cards')
@Index(['listId', 'order'])
export class Card {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 255 })
  title: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ default: 0 })
  order: number;

  @Column({
    type: 'enum',
    enum: Priority,
    default: Priority.MEDIUM,
  })
  priority: Priority;

  @Column({ nullable: true })
  dueDate: Date;

  @Column({ default: false })
  isCompleted: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Relations
  @ManyToOne(() => List, (list) => list.cards, { onDelete: 'CASCADE' })
  list: List;

  @Column()
  @Index()
  listId: string;

  @OneToMany(() => Checklist, (item) => item.card, { cascade: true })
  checklist: Checklist[];

  @OneToMany(() => CardLabel, (cardLabel) => cardLabel.card, { cascade: true })
  cardLabels: CardLabel[];
}
