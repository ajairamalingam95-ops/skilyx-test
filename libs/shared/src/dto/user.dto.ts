import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNotEmpty, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class AddUserExtraDetailsDto {
  @ApiProperty({ example: 'John Doe', required: false })
  @IsOptional()
  @IsString()
  full_name?: string;

  @ApiProperty({ example: 'johndoe', required: false })
  @IsOptional()
  @IsString()
  username?: string;

  @ApiProperty({ example: 'https://example.com/photo.jpg', required: false })
  @IsOptional()
  @IsString()
  profile_photo?: string;

  @ApiProperty({ example: 'Software Developer', required: false })
  @IsOptional()
  @IsString()
  bio?: string;

  @ApiProperty({ example: 'New York', required: false })
  @IsOptional()
  @IsString()
  location?: string;

  @ApiProperty({ example: 'America/New_York', required: false })
  @IsOptional()
  @IsString()
  timezone?: string;

  @ApiProperty({ example: ['English', 'Spanish'], required: false, type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  languages?: string[];

  @ApiProperty({ example: ['Web Development', 'AI'], required: false, type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  interests?: string[];

  @ApiProperty({ example: 'Software Engineer', required: false })
  @IsOptional()
  @IsString()
  profession?: string;

  @ApiProperty({ example: 'intermediate', required: false })
  @IsOptional()
  @IsString()
  exp_level?: string;

  @ApiProperty({ example: ['Learn React', 'Master TypeScript'], required: false, type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  learning_goals?: string[];
}

export class TutorBankDetailsDto {
  @ApiProperty({ example: '1234567890' })
  @IsString()
  @IsNotEmpty()
  account_no!: string;

  @ApiProperty({ example: 'SBIN0001234' })
  @IsString()
  @IsNotEmpty()
  ifsc!: string;
}

export class UpgradeToTutorDto {
  @ApiProperty({ example: 'ABCDE1234F' })
  @IsString()
  @IsNotEmpty()
  pan_number!: string;

  @ApiProperty({ type: TutorBankDetailsDto })
  @ValidateNested()
  @Type(() => TutorBankDetailsDto)
  bank_details!: TutorBankDetailsDto;

  @ApiProperty({ example: 'Senior Developer', required: false })
  @IsOptional()
  @IsString()
  job_title?: string;

  @ApiProperty({ example: 'TechCorp', required: false })
  @IsOptional()
  @IsString()
  company?: string;

  @ApiProperty({ example: 'Technology', required: false })
  @IsOptional()
  @IsString()
  industry?: string;

  @ApiProperty({ example: 5, required: false })
  @IsOptional()
  years_of_exp?: number;

  @ApiProperty({ example: 'https://portfolio.com', required: false })
  @IsOptional()
  @IsString()
  portfolio_url?: string;
}
