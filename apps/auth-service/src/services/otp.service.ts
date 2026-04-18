import { Injectable } from '@nestjs/common';
import { RedisService } from '@skillyx/shared';
import * as crypto from 'crypto';

@Injectable()
export class OtpService {
    constructor(private readonly redisService: RedisService) { }

    async generateOtp(email: string): Promise<string> {
        const otp = crypto.randomInt(100000, 999999).toString(); // Generate 6-digit OTP
        const ttl = 300; // OTP valid for 5 minutes
        await this.redisService.set(`otp:${email}`, otp, ttl);
        return otp;
    }

    async getOtp(email: string): Promise<string | null> {
        return this.redisService.get(`otp:${email}`);
    }

    async validateOtp(email: string, otp: string): Promise<boolean> {
        const storedOtp = await this.redisService.get(`otp:${email}`);
        if (storedOtp === otp) {
            await this.redisService.delete(`otp:${email}`);
            return true;
        }
        return false;
    }
}
