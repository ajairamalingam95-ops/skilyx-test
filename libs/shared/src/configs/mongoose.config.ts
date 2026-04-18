import { ConfigService } from '@nestjs/config';

export const getMongooseConfig = (configService: ConfigService) => ({
  uri: configService.getOrThrow('MONGO_URL'),
  dbName:
    configService.get('MONGODB_DB_NAME') ??
    configService.get('MONGO_DB_NAME') ??
    'skillyx',
});
