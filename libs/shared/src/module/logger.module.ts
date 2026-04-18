import { Module } from '@nestjs/common';
import { LoggerModule } from 'nestjs-pino';
import { getLoggerConfig } from '../configs/logger.config';

@Module({
  imports: [
    LoggerModule.forRoot(getLoggerConfig()),
  ],
  exports: [LoggerModule],
})
export class SharedLoggerModule {}