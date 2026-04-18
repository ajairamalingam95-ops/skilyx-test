import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNotEmpty, IsOptional, IsString, IsNumber } from 'class-validator';

export class CreateCourseDto {
  @ApiProperty({ example: 'Advanced JavaScript' })
  @IsString()
  @IsNotEmpty()
  title!: string;

  @ApiProperty({ example: 'Deep dive into modern JS and advanced patterns.' })
  @IsString()
  @IsNotEmpty()
  description!: string;

  @ApiProperty({ example: 'Programming' })
  @IsString()
  @IsNotEmpty()
  category!: string;

  @ApiProperty({ example: 999 })
  @IsNumber()
  price!: number;

  @ApiProperty({ example: 12 })
  @IsNumber()
  duration!: number;

  @ApiProperty({ example: ['JavaScript', 'Web', 'Advanced'], required: false, type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];
}
