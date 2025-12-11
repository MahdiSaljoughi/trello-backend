import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  Unique,
  Index,
  Column,
} from 'typeorm';
import { Card } from '../../cards/entities/card.entity';
import { Label } from './label.entity';

@Entity('card_labels')
@Unique(['cardId', 'labelId'])
@Index(['cardId'])
@Index(['labelId'])
export class CardLabel {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Card, (card) => card.cardLabels, { onDelete: 'CASCADE' })
  card: Card;

  @Column()
  cardId: string;

  @ManyToOne(() => Label, (label) => label.cardLabels, { onDelete: 'CASCADE' })
  label: Label;

  @Column()
  labelId: string;
}
