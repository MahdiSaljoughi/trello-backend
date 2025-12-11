import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { ListsService } from './lists.service';
import { CreateListDto } from './dto/create-list.dto';
import { UpdateListDto } from './dto/update-list.dto';
import { ApiTags, ApiOperation, ApiBody } from '@nestjs/swagger';

@ApiTags('lists')
@Controller('lists')
export class ListsController {
  constructor(private readonly listsService: ListsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new list' })
  @ApiBody({
    type: CreateListDto,
    examples: {
      sample: {
        summary: 'Example Payload',
        value: {
          title: 'To Do',
          description: 'Tasks to be done',
          order: 1,
          boardId: 'uuid-board-id',
        },
      },
    },
  })
  create(@Body() dto: CreateListDto) {
    return this.listsService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all lists' })
  findAll() {
    return this.listsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get list by id' })
  findOne(@Param('id') id: string) {
    return this.listsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update list' })
  update(@Param('id') id: string, @Body() dto: UpdateListDto) {
    return this.listsService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete list' })
  remove(@Param('id') id: string) {
    return this.listsService.remove(id);
  }
}
