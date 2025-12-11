import {
  IsString,
  IsUUID,
  IsOptional,
  MaxLength,
  IsNumber,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateListDto {
  @ApiProperty({ example: 'To Do' })
  @IsString()
  @MaxLength(255)
  title: string;

  @ApiProperty({ example: 'Tasks not started yet', required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: 0 })
  @IsOptional()
  @IsNumber()
  order?: number;

  @ApiProperty({ example: 'uuid-board-id' })
  @IsUUID()
  boardId: string;
}
