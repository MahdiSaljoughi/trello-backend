import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
  Unique,
} from 'typeorm';
import { List } from '../../lists/entities/list.entity';
import { Label } from '../../labels/entities/label.entity';

@Entity('boards')
export class Board {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 255 })
  @Unique(['title'])
  title: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Relations
  @OneToMany(() => List, (list) => list.board, { cascade: true })
  lists: List[];

  @OneToMany(() => Label, (label) => label.board, { cascade: true })
  labels: Label[];
}
