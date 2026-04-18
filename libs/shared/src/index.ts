export * from './shared.module';

export * from './configs/env.config';

export * from './configs/mongoose.config';

export * from './services/redis.service';
export * from './services/logger.service';

export { API_GATEWAY_NAME, APP_SERVICE_ROUTES, COMMON_ERROR_EXAMPLES, ENV_KEYS, COOKIE_CONSTANTS, JWT_CONSTANTS } from './constants/app.constant';
export * from './decorators/auth-swagger.decorators';

export * from './constants/auth.constant';

export * from './common/microservice.setup';
export * from './common/global-exception.filter';
export * from './common/logging.interceptor';

export * from './dto/auth.dto';
export * from './dto/user.dto';
export * from './dto/course.dto';

export * from './module/logger.module';