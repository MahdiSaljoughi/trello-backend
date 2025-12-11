import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { ChecklistService } from './checklist.service';
import { CreateChecklistDto } from './dto/create-checklist.dto';
import { UpdateChecklistDto } from './dto/update-checklist.dto';
import { MoveChecklistDto } from './dto/move-checklist.dto';
import { Checklist } from './entities/checklist.entity';

@ApiTags('checklist')
@Controller('checklist')
export class ChecklistController {
  constructor(private readonly checklistService: ChecklistService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new checklist item' })
  @ApiResponse({
    status: 201,
    description: 'Checklist item created',
    type: Checklist,
  })
  async create(
    @Body() createChecklistDto: CreateChecklistDto,
  ): Promise<Checklist> {
    return this.checklistService.create(createChecklistDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all checklist items' })
  @ApiQuery({
    name: 'cardId',
    required: false,
    description: 'Filter by card ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Return all checklist items',
    type: [Checklist],
  })
  async findAll(@Query('cardId') cardId?: string): Promise<Checklist[]> {
    return this.checklistService.findAll(cardId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a checklist item by ID' })
  @ApiResponse({
    status: 200,
    description: 'Return the checklist item',
    type: Checklist,
  })
  async findOne(@Param('id') id: string): Promise<Checklist> {
    return this.checklistService.findOne(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a checklist item' })
  @ApiResponse({
    status: 200,
    description: 'Checklist item updated',
    type: Checklist,
  })
  async update(
    @Param('id') id: string,
    @Body() updateChecklistDto: UpdateChecklistDto,
  ): Promise<Checklist> {
    return this.checklistService.update(id, updateChecklistDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a checklist item' })
  @ApiResponse({ status: 204, description: 'Checklist item deleted' })
  async remove(@Param('id') id: string): Promise<void> {
    return this.checklistService.remove(id);
  }

  @Put(':id/move')
  @ApiOperation({ summary: 'Move/reorder a checklist item' })
  @ApiResponse({
    status: 200,
    description: 'Checklist item moved',
    type: Checklist,
  })
  async move(
    @Param('id') id: string,
    @Body() moveChecklistDto: MoveChecklistDto,
  ): Promise<Checklist> {
    return this.checklistService.moveChecklist(id, moveChecklistDto);
  }

  @Put(':id/toggle')
  @ApiOperation({ summary: 'Toggle checklist item completion' })
  @ApiResponse({
    status: 200,
    description: 'Checklist item toggled',
    type: Checklist,
  })
  async toggleComplete(@Param('id') id: string): Promise<Checklist> {
    return this.checklistService.toggleComplete(id);
  }

  @Get('card/:cardId')
  @ApiOperation({ summary: 'Get checklist items by card ID' })
  @ApiResponse({
    status: 200,
    description: 'Return checklist items for card',
    type: [Checklist],
  })
  async findByCardId(@Param('cardId') cardId: string): Promise<Checklist[]> {
    return this.checklistService.findByCardId(cardId);
  }

  @Get('card/:cardId/stats')
  @ApiOperation({ summary: 'Get checklist statistics for a card' })
  @ApiResponse({ status: 200, description: 'Return checklist stats' })
  async getChecklistStats(
    @Param('cardId') cardId: string,
  ): Promise<{ total: number; completed: number }> {
    return this.checklistService.getChecklistStats(cardId);
  }
}
