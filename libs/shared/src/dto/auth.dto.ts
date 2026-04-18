import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, Length } from 'class-validator';
import { GOOGLE_SIGNON, SEND_OTP, VERIFY_OTP_EMAIL, VERIFY_OTP } from '../constants/auth.constant';

export class IGoogleSignonDto {
  @ApiProperty({ example: GOOGLE_SIGNON.EXAMPLE, description: GOOGLE_SIGNON.DESCRIPTION })
  @IsString()
  @IsNotEmpty()
  idToken!: string;
}

export class SendOtpDto {
  @ApiProperty({ example: SEND_OTP.EXAMPLE, description: SEND_OTP.DESCRIPTION })
  @IsEmail()
  @IsNotEmpty()
  email!: string;
}

export class VerifyOtpDto {
  @ApiProperty({ example: VERIFY_OTP_EMAIL.EXAMPLE, description: VERIFY_OTP_EMAIL.DESCRIPTION })
  @IsEmail()
  email!: string;

  @ApiProperty({ example: VERIFY_OTP.EXAMPLE, minLength: 6, maxLength: 6, description: VERIFY_OTP.DESCRIPTION })
  @IsString()
  @Length(6, 6)
  otp!: string;
}