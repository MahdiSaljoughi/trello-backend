import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateBoardDto } from './dto/create-board.dto';
import { UpdateBoardDto } from './dto/update-board.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Board } from './entities/board.entity';
import { List } from '../lists/entities/list.entity';

@Injectable()
export class BoardsService {
  constructor(
    @InjectRepository(Board)
    private boardRepository: Repository<Board>,
    @InjectRepository(List)
    private listRepository: Repository<List>,
  ) {}

  async create(createBoardDto: CreateBoardDto): Promise<Board> {
    const existingBoard = await this.boardRepository.findOne({
      where: { title: createBoardDto.title },
    });

    if (existingBoard) {
      throw new ConflictException(
        `A board with the title - ${createBoardDto.title} - already exists.`,
      );
    }

    const board = this.boardRepository.create(createBoardDto);

    const defaultLists = [
      { title: 'Backlog', order: 0 },
      { title: 'To Do', order: 1 },
      { title: 'In Progress', order: 2 },
      { title: 'Review', order: 3 },
      { title: 'Release', order: 4 },
      { title: 'Archived', order: 5 },
    ];

    const savedBoard = await this.boardRepository.save(board);

    const lists = defaultLists.map((list) =>
      this.listRepository.create({
        ...list,
        boardId: savedBoard.id,
      }),
    );

    await this.listRepository.save(lists);

    return savedBoard;
  }

  async findAll(): Promise<Board[]> {
    return this.boardRepository.find({
      relations: {
        lists: {
          cards: {
            cardLabels: true,
            checklist: true,
          },
        },
      },
      order: {
        createdAt: 'DESC',
        lists: {
          order: 'ASC',
          cards: {
            order: 'ASC',
          },
        },
      },
    });
  }

  async findOne(id: string): Promise<Board> {
    const board = await this.boardRepository.findOne({
      where: { id },
      relations: {
        lists: {
          cards: {
            cardLabels: true,
            checklist: true,
          },
        },
      },
      order: {
        lists: {
          order: 'ASC',
          cards: {
            order: 'ASC',
          },
        },
      },
    });

    if (!board) {
      throw new NotFoundException(`Board with ID ${id} not found`);
    }

    return board;
  }

  async update(id: string, updateBoardDto: UpdateBoardDto): Promise<Board> {
    const board = await this.findOne(id);

    if (!board) {
      throw new NotFoundException(`Board with ID ${id} not found`);
    }

    const existingBoard = await this.boardRepository.findOne({
      where: { title: updateBoardDto.title },
    });

    if (existingBoard) {
      throw new ConflictException(
        `A board with the title - ${updateBoardDto.title} - already exists.`,
      );
    }

    Object.assign(board, updateBoardDto);

    return this.boardRepository.save(board);
  }

  async remove(id: string): Promise<void> {
    const board = await this.findOne(id);

    if (!board) {
      throw new NotFoundException(`Board with ID ${id} not found`);
    }

    await this.boardRepository.remove(board);
  }
}
