import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AuthServiceController } from './auth-service.controller';
import { AuthService } from './auth-service.service';
import { EmailService } from './services/email.service';
import { OtpService } from './services/otp.service';
import { RedisService, getEnvConfig, API_GATEWAY_NAME, SharedLoggerModule } from '@skillyx/shared';

@Module({
  imports: [
    SharedLoggerModule,
    ConfigModule.forRoot({
      isGlobal: true,
      load: [getEnvConfig],
    }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get('JWT_ACCESS_TOKEN_SECRET'),
        signOptions: { expiresIn: '15m' },
      }),
    }),
    ClientsModule.register([
      {
        name: API_GATEWAY_NAME.USER_SERVICE,
        transport: Transport.REDIS,
        options: {
          host: process.env.REDIS_HOST ?? 'localhost',
          port: parseInt(process.env.REDIS_PORT ?? '6379'),
        },
      },
    ]),
  ],
  controllers: [AuthServiceController],
  providers: [AuthService, EmailService, OtpService, RedisService],
})
export class AuthServiceModule {}
