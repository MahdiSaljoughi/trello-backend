import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { CardsService } from './cards.service';
import { CreateCardDto } from './dto/create-card.dto';
import { UpdateCardDto } from './dto/update-card.dto';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Card } from './entities/card.entity';
import { MoveCardDto } from './dto/move-card.dto';

@ApiTags('Cards')
@Controller('cards')
export class CardsController {
  constructor(private readonly cardsService: CardsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new card' })
  @ApiResponse({
    status: 201,
    description: 'Card created successfully',
    type: Card,
    example: {
      id: 'uuid',
      title: 'Card title',
      description: 'Card description',
      priority: 'LOW',
      dueDate: '2023-06-01',
      isCompleted: false,
      createdAt: '2023-06-01T00:00:00.000Z',
      updatedAt: '2023-06-01T00:00:00.000Z',
      list: {},
    },
  })
  create(
    @Body('listId') listId: string,
    createCardDto: CreateCardDto,
  ): Promise<Card> {
    return this.cardsService.create(listId, createCardDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all cards' })
  @ApiResponse({
    status: 200,
    description: 'Return all cards',
    type: [Card],
    example: [
      {
        id: 'uuid',
        title: 'Card title',
        description: 'Card description',
        priority: 'LOW',
        dueDate: '2023-06-01',
        isCompleted: false,
        createdAt: '2023-06-01T00:00:00.000Z',
        updatedAt: '2023-06-01T00:00:00.000Z',
        list: {},
      },
    ],
  })
  findAll(): Promise<Card[]> {
    return this.cardsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a card by ID' })
  @ApiResponse({
    status: 200,
    description: 'Return the card',
    type: Card,
    example: {
      id: 'uuid',
      title: 'Card title',
      description: 'Card description',
      priority: 'LOW',
      dueDate: '2023-06-01',
      isCompleted: false,
      createdAt: '2023-06-01T00:00:00.000Z',
      updatedAt: '2023-06-01T00:00:00.000Z',
      list: {},
    },
  })
  findOne(@Param('id') id: string): Promise<Card> {
    return this.cardsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a card' })
  @ApiResponse({
    status: 200,
    description: 'Card updated successfully',
    type: Card,
    example: {
      id: 'uuid',
      title: 'Updated card title',
      description: 'Updated card description',
      priority: 'HIGH',
      dueDate: '2023-07-01',
      isCompleted: true,
      createdAt: '2023-06-01T00:00:00.000Z',
      updatedAt: '2023-06-15T00:00:00.000Z',
      list: {},
    },
  })
  update(
    @Param('id') id: string,
    @Body() updateCardDto: UpdateCardDto,
  ): Promise<Card> {
    return this.cardsService.update(id, updateCardDto);
  }

  @Patch(':id/move')
  @ApiOperation({ summary: 'Move a card to another list or reorder' })
  @ApiResponse({
    status: 200,
    description: 'Card moved successfully',
    type: Card,
    example: {
      id: 'uuid',
      title: 'Card title',
      description: 'Card description',
      priority: 'LOW',
      dueDate: '2023-06-01',
      isCompleted: false,
      createdAt: '2023-06-01T00:00:00.000Z',
      updatedAt: '2023-06-10T00:00:00.000Z',
      list: {},
    },
  })
  move(
    @Param('id') id: string,
    @Body() moveCardDto: MoveCardDto,
  ): Promise<Card> {
    return this.cardsService.moveCard(id, moveCardDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a card' })
  @ApiResponse({ status: 204, description: 'Card deleted successfully' })
  remove(@Param('id') id: string): Promise<void> {
    return this.cardsService.remove(id);
  }
}
