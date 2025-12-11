import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCardDto } from './dto/create-card.dto';
import { UpdateCardDto } from './dto/update-card.dto';
import { Card } from './entities/card.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { List } from '../lists/entities/list.entity';
import { Priority } from 'src/shared/enums';
import { MoveCardDto } from './dto/move-card.dto';

@Injectable()
export class CardsService {
  constructor(
    @InjectRepository(Card)
    private cardRepository: Repository<Card>,
    @InjectRepository(List)
    private listRepository: Repository<List>,
  ) {}

  async create(listId: string, createCardDto: CreateCardDto): Promise<Card> {
    const list = await this.listRepository.findOne({ where: { id: listId } });

    if (!list) {
      throw new NotFoundException(`List with ID ${listId} not found`);
    }

    const lastCard = await this.cardRepository.findOne({
      where: { list: { id: listId } },
      order: { order: 'DESC' },
    });

    const order = lastCard ? lastCard.order + 1 : 0;

    const card = this.cardRepository.create({
      ...createCardDto,
      list,
      order,
      priority: createCardDto.priority || Priority.MEDIUM,
    });

    return this.cardRepository.save(card);
  }

  async findAll(): Promise<Card[]> {
    return this.cardRepository.find({ relations: { list: true } });
  }

  async findOne(id: string): Promise<Card> {
    const card = await this.cardRepository.findOne({
      where: { id },
      relations: { list: true },
    });

    if (!card) {
      throw new NotFoundException(`Card with ID ${id} not found`);
    }

    return card;
  }

  async update(id: string, updateCardDto: UpdateCardDto): Promise<Card> {
    const card = await this.cardRepository.findOne({ where: { id } });

    if (!card) {
      throw new NotFoundException(`Card with ID ${id} not found`);
    }

    Object.assign(card, updateCardDto);
    return this.cardRepository.save(card);
  }

  async remove(id: string): Promise<void> {
    await this.cardRepository.delete({ id });
  }

  async moveCard(id: string, moveCardDto: MoveCardDto): Promise<Card> {
    const card = await this.cardRepository.findOne({
      where: { id },
      relations: { list: true },
    });

    if (!card) {
      throw new NotFoundException(`Card with ID ${id} not found`);
    }

    const { newOrder, targetListId } = moveCardDto;

    if (card.listId !== targetListId) {
      await this.cardRepository
        .createQueryBuilder()
        .update(Card)
        .set({ order: () => 'order - 1' })
        .where('listId = :listId AND order > :order', {
          listId: card.listId,
          order: card.order,
        })
        .execute();

      await this.cardRepository
        .createQueryBuilder()
        .update(Card)
        .set({ order: () => 'order + 1' })
        .where('listId = :listId AND order >= :newOrder', {
          listId: targetListId,
          newOrder,
        })
        .execute();
    } else {
      if (card.order < newOrder) {
        await this.cardRepository
          .createQueryBuilder()
          .update(Card)
          .set({ order: () => 'order - 1' })
          .where(
            'listId = :listId AND order > :currentOrder AND order <= :newOrder',
            {
              listId: card.listId,
              currentOrder: card.order,
              newOrder,
            },
          )
          .execute();
      } else {
        await this.cardRepository
          .createQueryBuilder()
          .update(Card)
          .set({ order: () => 'order + 1' })
          .where(
            'listId = :listId AND order >= :currentOrder AND order < :newOrder',
            {
              listId: card.listId,
              currentOrder: card.order,
              newOrder,
            },
          )
          .execute();
      }
    }

    card.listId = targetListId;
    card.order = newOrder;

    return this.cardRepository.save(card);
  }
}
