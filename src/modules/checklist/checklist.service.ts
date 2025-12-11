import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateChecklistDto } from './dto/create-checklist.dto';
import { UpdateChecklistDto } from './dto/update-checklist.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Checklist } from './entities/checklist.entity';
import { Repository } from 'typeorm';
import { Card } from '../cards/entities/card.entity';
import { Priority } from 'src/shared/enums';
import { MoveChecklistDto } from './dto/move-checklist.dto';

@Injectable()
export class ChecklistService {
  constructor(
    @InjectRepository(Checklist)
    private checklistRepository: Repository<Checklist>,
    @InjectRepository(Card)
    private cardRepository: Repository<Card>,
  ) {}

  async create(createChecklistDto: CreateChecklistDto): Promise<Checklist> {
    const card = await this.cardRepository.findOne({
      where: { id: createChecklistDto.cardId },
    });

    if (!card) {
      throw new NotFoundException(
        `Card with ID ${createChecklistDto.cardId} not found`,
      );
    }

    const lastChecklist = await this.checklistRepository.findOne({
      where: { cardId: createChecklistDto.cardId },
      order: { order: 'DESC' },
    });

    const order = lastChecklist ? lastChecklist.order + 1 : 0;

    const checklist = this.checklistRepository.create({
      ...createChecklistDto,
      order,
      priority: createChecklistDto.priority || Priority.MEDIUM,
    });

    return this.checklistRepository.save(checklist);
  }

  findAll(cardId?: string): Promise<Checklist[]> {
    const where = cardId ? { cardId } : {};

    return this.checklistRepository.find({
      where,
      relations: { card: true },
      order: { order: 'ASC' },
    });
  }

  async findOne(id: string): Promise<Checklist> {
    const checklistItem = await this.checklistRepository.findOne({
      where: { id },
      relations: ['card'],
    });

    if (!checklistItem) {
      throw new NotFoundException(`Checklist item with ID ${id} not found`);
    }

    return checklistItem;
  }

  async update(
    id: string,
    updateChecklistDto: UpdateChecklistDto,
  ): Promise<Checklist> {
    const checklistItem = await this.findOne(id);

    Object.assign(checklistItem, updateChecklistDto);

    return this.checklistRepository.save(checklistItem);
  }

  async remove(id: string): Promise<void> {
    const checklistItem = await this.findOne(id);

    await this.checklistRepository.remove(checklistItem);

    await this.checklistRepository
      .createQueryBuilder()
      .update(Checklist)
      .set({ order: () => '`order` - 1' })
      .where('cardId = :cardId AND `order` > :order', {
        cardId: checklistItem.cardId,
        order: checklistItem.order,
      })
      .execute();
  }

  async moveChecklist(
    id: string,
    moveCardDto: MoveChecklistDto,
  ): Promise<Checklist> {
    const checklistItem = await this.findOne(id);
    const { newOrder, cardId } = moveCardDto;

    if (checklistItem.cardId !== cardId) {
      throw new BadRequestException(
        'Cannot move checklist item to another card',
      );
    }

    if (checklistItem.order < newOrder) {
      await this.checklistRepository
        .createQueryBuilder()
        .update(Checklist)
        .set({ order: () => '`order` - 1' })
        .where(
          'cardId = :cardId AND `order` > :oldOrder AND `order` <= :newOrder',
          {
            cardId,
            oldOrder: checklistItem.order,
            newOrder,
          },
        )
        .execute();
    } else {
      await this.checklistRepository
        .createQueryBuilder()
        .update(Checklist)
        .set({ order: () => '`order` + 1' })
        .where(
          'cardId = :cardId AND `order` >= :newOrder AND `order` < :oldOrder',
          {
            cardId,
            newOrder,
            oldOrder: checklistItem.order,
          },
        )
        .execute();
    }

    checklistItem.order = newOrder;

    return this.checklistRepository.save(checklistItem);
  }

  async toggleComplete(id: string): Promise<Checklist> {
    const checklistItem = await this.findOne(id);

    checklistItem.isCompleted = !checklistItem.isCompleted;

    return this.checklistRepository.save(checklistItem);
  }

  async findByCardId(cardId: string): Promise<Checklist[]> {
    return this.checklistRepository.find({
      where: { cardId },
      order: { order: 'ASC' },
    });
  }

  async getChecklistStats(
    cardId: string,
  ): Promise<{ total: number; completed: number }> {
    const [total, completed] = await Promise.all([
      this.checklistRepository.count({ where: { cardId } }),
      this.checklistRepository.count({ where: { cardId, isCompleted: true } }),
    ]);

    return { total, completed };
  }
}
