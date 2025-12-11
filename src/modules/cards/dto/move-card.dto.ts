import { IsString, IsNumber, Min } from 'class-validator';

export class MoveCardDto {
  @IsString()
  targetListId: string;

  @IsNumber()
  @Min(0)
  newOrder: number;
}
