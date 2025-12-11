import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { List } from './entities/list.entity';
import { CreateListDto } from './dto/create-list.dto';
import { UpdateListDto } from './dto/update-list.dto';
import { Board } from '../boards/entities/board.entity';

@Injectable()
export class ListsService {
  constructor(
    @InjectRepository(List)
    private readonly listRepository: Repository<List>,

    @InjectRepository(Board)
    private readonly boardRepository: Repository<Board>,
  ) {}

  async create(dto: CreateListDto): Promise<List> {
    const board = await this.boardRepository.findOne({
      where: { id: dto.boardId },
    });

    if (!board) {
      throw new NotFoundException('Board not found');
    }

    const list = this.listRepository.create({
      ...dto,
      board,
      order: dto.order ?? 0,
    });

    return this.listRepository.save(list);
  }

  async findAll(): Promise<List[]> {
    return this.listRepository.find({
      relations: ['board', 'cards'],
      order: { order: 'ASC' },
    });
  }

  async findOne(id: string): Promise<List> {
    const list = await this.listRepository.findOne({
      where: { id },
      relations: ['board', 'cards'],
    });

    if (!list) {
      throw new NotFoundException('List not found');
    }

    return list;
  }

  async update(id: string, dto: UpdateListDto): Promise<List> {
    const list = await this.findOne(id);

    Object.assign(list, dto);

    return this.listRepository.save(list);
  }

  async remove(id: string) {
    const list = await this.findOne(id);
    await this.listRepository.remove(list);

    return {
      message: 'List deleted successfully',
      id,
    };
  }
}
