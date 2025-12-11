import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateBoardDto {
  @ApiProperty({ example: 'My Board' })
  @IsString()
  @MaxLength(255)
  title: string;

  @ApiProperty({ example: 'Some description', required: false })
  @IsString()
  @IsOptional()
  description?: string;
}
