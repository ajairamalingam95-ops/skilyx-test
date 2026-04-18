import { verify } from "crypto";
import { ref } from "process";

export const API_GATEWAY_NAME = {
    AUTH_SERVICE: 'AUTH_SERVICE',
    USER_SERVICE: 'USER_SERVICE',
    COURSE_SERVICE: 'COURSE_SERVICE',
};

export const APP_SERVICE_ROUTES = {
    auth: {
        authenticateSingleSignOn: 'auth.googleSignIn',
        refreshToken: 'auth.refreshToken',
        logout: 'auth.logout',
        sendOtp: 'auth.sendOtp',
        verifyOtp: 'auth.verifyOtp',
        resendOtp: 'auth.resendOtp',
    },
    user: {
        findByEmail: 'user.findByEmail',
        findById: 'user.findById',
        create: 'user.create',
        updateById: 'user.updateById',
        addExtraDetails: 'user.addExtraDetails',
        upgradeToTutor: 'user.upgradeToTutor',
        clearRefreshTokenByHash: 'user.clearRefreshTokenByHash',
    },
    course: {
        create: 'course.create',
    },
}

export const COMMON_ERROR_EXAMPLES = {
  400: {
    message: 'Validation Failed / Bad Request',
    example: { status: false, statusCode: 400, message: 'Invalid input data, mapla!', data: null }
  },
  401: {
    message: 'Unauthorized - Token Missing or Invalid',
    example: { status: false, statusCode: 401, message: 'Authentication failed', data: null }
  },
  403: {
    message: 'Forbidden - Insufficient Permissions',
    example: { status: false, statusCode: 403, message: 'You do not have access to this resource', data: null }
  },
  404: {
    message: 'Resource Not Found',
    example: { status: false, statusCode: 404, message: 'The requested item was not found', data: null }
  },
  500: {
    message: 'Internal Server Error',
    example: { status: false, statusCode: 500, message: "Something went wrong on our side, mapla!", data: null }
  },
  429: {
    message: 'Too Many Requests - Rate Limit Exceeded',
    example: { status: false, statusCode: 429, message: 'You have made too many requests. Please try again later.', data: null }
  }
};

export const ENV_KEYS = {
  JWT_ACCESS_TOKEN_SECRET: 'JWT_ACCESS_TOKEN_SECRET',
  JWT_REFRESH_TOKEN_SECRET: 'JWT_REFRESH_TOKEN_SECRET',
  JWT_ACCESS_TOKEN_EXPIRES: 'JWT_ACCESS_TOKEN_EXPIRES',
  JWT_REFRESH_TOKEN_EXPIRES: 'JWT_REFRESH_TOKEN_EXPIRES',
  GOOGLE_WEB_CLIENT_ID: 'GOOGLE_WEB_CLIENT_ID',
  MONGO_URL: 'MONGO_URL',
  REDIS_HOST: 'REDIS_HOST',
  REDIS_PORT: 'REDIS_PORT',
};

export const COOKIE_CONSTANTS = {
  REFRESH_TOKEN_NAME: 'refreshToken',
  MAX_AGE_DAYS: 7,
  ABSOLUTE_MAX_AGE_DAYS: 30,
  PATH: '/auth',
  SAME_SITE: 'none' as const,
};

export const JWT_CONSTANTS = {
  ACCESS_TOKEN_EXPIRY: '15m',
  REFRESH_TOKEN_EXPIRY: '7d',
  REFRESH_TOKEN_CLEANUP_INTERVAL: 24 * 60 * 60 * 1000,
  MAX_REFRESH_TOKEN_AGE_DAYS: 7,
  TOKEN_PARTS_LENGTH: 3,
};
