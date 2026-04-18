import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { CourseServiceController } from './course-service.controller';
import { CourseServiceService } from './course-service.service';
import { getEnvConfig, getMongooseConfig, SharedLoggerModule  } from '@skillyx/shared';
import { Course, CourseSchema } from './schemas/course.schema';

@Module({
  imports: [
    SharedLoggerModule,
    ConfigModule.forRoot({
      isGlobal: true,
      load: [getEnvConfig],
      envFilePath: ['environments/.env.development', 'environments/.env'],
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => getMongooseConfig(configService),
    }),
    MongooseModule.forFeature([{ name: Course.name, schema: CourseSchema }]),
  ],
  controllers: [CourseServiceController],
  providers: [CourseServiceService],
})
export class CourseServiceModule {}
