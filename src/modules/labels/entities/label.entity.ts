import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  CreateDateColumn,
  Index,
} from 'typeorm';
import { Board } from '../../boards/entities/board.entity';
import { CardLabel } from './card-label.entity';

@Entity('labels')
@Index(['boardId', 'name'], { unique: true })
export class Label {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 100 })
  name: string;

  @Column({ length: 7 }) // #RRGGBB
  color: string;

  @CreateDateColumn()
  createdAt: Date;

  // Relations
  @ManyToOne(() => Board, (board) => board.labels, { onDelete: 'CASCADE' })
  board: Board;

  @Column()
  @Index()
  boardId: string;

  @OneToMany(() => CardLabel, (cardLabel) => cardLabel.label, { cascade: true })
  cardLabels: CardLabel[];
}
