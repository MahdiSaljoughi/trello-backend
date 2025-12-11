import { ApiProperty } from '@nestjs/swagger';
import {
  IsDateString,
  IsEnum,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';
import { Priority } from 'src/shared/enums';

export class CreateChecklistDto {
  @ApiProperty({
    example: 'My Checklist',
    description: 'Title of the checklist',
  })
  @IsString()
  title: string;

  @ApiProperty({
    example: 'Some description',
    required: false,
  })
  @IsOptional()
  @IsEnum(Priority)
  priority?: Priority;

  @ApiProperty({
    example: '2024-12-31T23:59:59Z',
    required: false,
    description: 'Due date of the checklist item in ISO 8601 format',
  })
  @IsOptional()
  @IsDateString()
  dueDate?: Date;

  @ApiProperty({
    example: '123e4567-e89b-12d3-a456-426655440000',
    description: 'ID of the card to which the checklist item belongs',
  })
  @IsUUID()
  cardId: string;
}
