import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UserServiceController } from './user-service.controller';
import { UserServiceService } from './user-service.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { getEnvConfig, getMongooseConfig, SharedLoggerModule } from '@skillyx/shared';
import { User, UserSchema } from './schemas/user.schema';
import { TutorProfile, TutorProfileSchema } from './schemas/tutor-profile.schema';

@Module({
  imports: [
    SharedLoggerModule,
    ConfigModule.forRoot({
      isGlobal: true,
      load: [getEnvConfig],
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => getMongooseConfig(configService),
    }),
    MongooseModule.forFeature([
      { name: User.name, schema: UserSchema },
      { name: TutorProfile.name, schema: TutorProfileSchema },
    ]),
  ],
  controllers: [UserServiceController],
  providers: [UserServiceService],
})
export class UserServiceModule {}
