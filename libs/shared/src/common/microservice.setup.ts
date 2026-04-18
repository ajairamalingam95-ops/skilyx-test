// libs/shared/src/utils/setup.ts
import { INestApplication, ValidationPipe } from '@nestjs/common';
import cookieParser from 'cookie-parser';
import { GlobalExceptionFilter } from './global-exception.filter'; 
import { Logger } from "nestjs-pino";

export function setupMicroservice(app: INestApplication, serviceName: string) {
  // 1. Cookie Parser
  app.use(cookieParser());

  app.useLogger(app.get(Logger));

  // 3. Global Filters
  app.useGlobalFilters(new GlobalExceptionFilter());

  // 4. Global Validation (DTO check panna idhu kandipa venum)
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true,
    forbidNonWhitelisted: true,
  }));
}