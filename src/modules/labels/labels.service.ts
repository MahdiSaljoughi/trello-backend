import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Label } from './entities/label.entity';
import { CreateLabelDto } from './dto/create-label.dto';
import { UpdateLabelDto } from './dto/update-label.dto';
import { Board } from '../boards/entities/board.entity';

@Injectable()
export class LabelsService {
  constructor(
    @InjectRepository(Label)
    private readonly labelRepository: Repository<Label>,

    @InjectRepository(Board)
    private readonly boardRepository: Repository<Board>,
  ) {}

  async create(dto: CreateLabelDto): Promise<Label> {
    const board = await this.boardRepository.findOne({
      where: { id: dto.boardId },
    });

    if (!board) {
      throw new NotFoundException('Board not found');
    }

    const existing = await this.labelRepository.findOne({
      where: { boardId: dto.boardId, name: dto.name },
    });

    if (existing) {
      throw new ConflictException('Label name already exists in this board');
    }

    const label = this.labelRepository.create({ ...dto, board });
    return this.labelRepository.save(label);
  }

  async findAll(): Promise<Label[]> {
    return this.labelRepository.find({ relations: ['board'] });
  }

  async findOne(id: string): Promise<Label> {
    const label = await this.labelRepository.findOne({
      where: { id },
      relations: ['board', 'cardLabels'],
    });

    if (!label) throw new NotFoundException('Label not found');

    return label;
  }

  async update(id: string, dto: UpdateLabelDto): Promise<Label> {
    const label = await this.findOne(id);

    if (dto.name) {
      const duplicate = await this.labelRepository.findOne({
        where: {
          boardId: label.boardId,
          name: dto.name,
        },
      });

      if (duplicate && duplicate.id !== id) {
        throw new ConflictException(
          'Another label with this name already exists in this board',
        );
      }
    }

    Object.assign(label, dto);

    return this.labelRepository.save(label);
  }

  async remove(id: string) {
    const label = await this.findOne(id);
    await this.labelRepository.remove(label);
    return { message: 'Label deleted successfully' };
  }
}
