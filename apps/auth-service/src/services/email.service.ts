import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

@Injectable()
export class EmailService {
  private transporter: nodemailer.Transporter | null = null;

  constructor(private config: ConfigService) {}

  private getTransporter() {
    if (!this.transporter) {
      const host = this.config.get<string>('SMTP_HOST');
      const port = this.config.get<string>('SMTP_PORT');
      const user = this.config.get<string>('SMTP_USER');
      const pass = this.config.get<string>('SMTP_PASS');

      if (!host || !port || !user || !pass) {
        throw new InternalServerErrorException('SMTP configuration is missing');
      }

      this.transporter = nodemailer.createTransport({
        host,
        port: parseInt(port, 10),
        secure: false,
        auth: {
          user,
          pass,
        },
      });
    }

    return this.transporter;
  }

  async sendOtpEmail(email: string, otp: string): Promise<void> {
    const transporter = this.getTransporter();
    const from = this.config.get<string>('SMTP_FROM');

    if (!from) {
      throw new InternalServerErrorException('SMTP_FROM configuration is missing');
    }

    try {
      await transporter.sendMail({
        from,
        to: email,
        subject: 'Your OTP for Skillyx Login',
        html: `
          <h2>Your OTP Code</h2>
          <p>Your OTP code is: <strong>${otp}</strong></p>
          <p>This code will expire in 5 minutes.</p>
          <p>If you didn't request this code, please ignore this email.</p>
        `,
      });
    } catch (error) {
      throw new InternalServerErrorException('Failed to send email');
    }
  }
}
