import { IsString, IsUUID, Length, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateLabelDto {
  @ApiProperty({ example: 'Urgent' })
  @IsString()
  @Length(1, 100)
  name: string;

  @ApiProperty({ example: '#FF0000' })
  @IsString()
  @Matches(/^#[0-9A-Fa-f]{6}$/, { message: 'Color must be a valid hex code' })
  color: string;

  @ApiProperty({ example: 'b4a7f33d-3847-4de2-842e-28b740d7e0d7' })
  @IsUUID()
  boardId: string;
}
