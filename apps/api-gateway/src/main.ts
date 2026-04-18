import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';
import { ApiGatewayModule } from './api-gateway.module';
import { ConfigService } from '@nestjs/config';
import { setupMicroservice } from '@skillyx/shared';


async function bootstrap() {
  const app = await NestFactory.create(ApiGatewayModule);
  const configService = app.get(ConfigService);
  
  // Setup microservice configuration
  setupMicroservice(app, 'API Gateway');

  const config = new DocumentBuilder()
    .setTitle('Skillyx API Gateway')
    .setDescription('API Gateway for Skillyx microservices')
    .setVersion('1.0')
    .addBearerAuth(
      { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
      'JWT-auth',
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  const port = configService.get('GATEWAY_PORT') ?? 3002;
  await app.listen(port);
  console.log(`API Gateway running on port ${port}`);
  console.log(`Swagger available at http://localhost:${port}/api`);
}
bootstrap();
