import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { getEnvConfig } from './configs/env.config';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true, load: [getEnvConfig] })],
  providers: [],
  exports: [],
})
export class SharedModule {}
