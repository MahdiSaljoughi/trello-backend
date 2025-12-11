import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsUUID, Min } from 'class-validator';

export class MoveChecklistDto {
  @ApiProperty({ description: 'The new order position of the checklist item' })
  @IsNumber()
  @Min(0)
  newOrder: number;

  @ApiProperty({
    description: 'The ID of the card the checklist item belongs to',
  })
  @IsUUID()
  cardId: string;
}
