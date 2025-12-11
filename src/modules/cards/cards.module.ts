import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CardsController } from './cards.controller';
import { CardsService } from './cards.service';
import { Card } from './entities/card.entity';
import { List } from '../lists/entities/list.entity';
import { ChecklistModule } from '../checklist/checklist.module';

@Module({
  imports: [TypeOrmModule.forFeature([Card, List]), ChecklistModule],
  controllers: [CardsController],
  providers: [CardsService],
})
export class CardsModule {}
