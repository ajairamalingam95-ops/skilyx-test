import { NestFactory } from '@nestjs/core';
import { AuthServiceModule } from './auth-service.module';
import { ConfigService } from '@nestjs/config';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.create(AuthServiceModule);
  const configService = app.get(ConfigService);

  // Setup Redis transport for microservice
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.REDIS,
    options: {
      host: process.env.REDIS_HOST ?? 'localhost',
      port: parseInt(process.env.REDIS_PORT ?? '6379'),
    },
  });

  await app.startAllMicroservices();
  const port = configService.get('AUTH_PORT') ?? 3000;
  await app.listen(port);
  console.log(`Auth Service running on port ${port}`);
  console.log(`Redis microservice connected`);
}
bootstrap();
