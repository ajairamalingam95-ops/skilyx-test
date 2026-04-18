import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ApiGatewayController } from './api-gateway.controller';
import { ConfigModule } from '@nestjs/config';
import { getEnvConfig, API_GATEWAY_NAME, SharedLoggerModule } from '@skillyx/shared';

@Module({
  imports: [
    SharedLoggerModule,
    ConfigModule.forRoot({
      isGlobal: true,
      load: [getEnvConfig],
    }),
    ClientsModule.register([
      {
        name: API_GATEWAY_NAME.AUTH_SERVICE,
        transport: Transport.REDIS,
        options: {
          host: process.env.REDIS_HOST ?? 'localhost',
          port: parseInt(process.env.REDIS_PORT ?? '6379'),
        },
      },
      {
        name: API_GATEWAY_NAME.USER_SERVICE,
        transport: Transport.REDIS,
        options: {
          host: process.env.REDIS_HOST ?? 'localhost',
          port: parseInt(process.env.REDIS_PORT ?? '6379'),
        },
      },
      {
        name: API_GATEWAY_NAME.COURSE_SERVICE,
        transport: Transport.REDIS,
        options: {
          host: process.env.REDIS_HOST ?? 'localhost',
          port: parseInt(process.env.REDIS_PORT ?? '6379'),
        },
      },
    ]),
  ],
  controllers: [ApiGatewayController],
  providers: [],
})
export class ApiGatewayModule {}
