import { ConfigModuleOptions } from '@nestjs/config';
import { join } from 'path';

export const getEnvConfig = (): ConfigModuleOptions => ({
  isGlobal: true,
  envFilePath: join(process.cwd(), 'environments', `.env.${process.env.NODE_ENV || 'development'}`),
});