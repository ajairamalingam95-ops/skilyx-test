export const ERROR_MESSAGES = {
  NO_TOKEN_PROVIDED: 'No token provided',
  INVALID_TOKEN: 'Invalid token',
};


export const DB_CONSTANTS = {
  COLLECTIONS: {
    USERS: 'users',
    OTP: 'otps',
    REFRESH_TOKENS: 'refreshtokens',
  },
  PURPOSES: {
    LOGIN: 'login',
    PASSWORD_RESET: 'password_reset',
  },
};

export const HEALTH_CHECK_CONSTANTS = 'API Gateway is healthy';
export const JWT_AUTH = 'JWT-auth';

export const APP_ROUTES = {
  auth: {
    controllerName: 'auth',
    pathNames: {
      GOOGLE_SIGNIN: 'google-signin',
      SEND_OTP: 'send-otp',
      RESEND_OTP: 'resend-otp',
      VERIFY_OTP: 'verify-otp',
      REFRESH_TOKEN: 'refresh-token',
      LOGOUT: 'logout',
    },
    apiTag: 'Authentication',
  },
  user: {
    controllerName: 'user',
    pathNames: {
      ADD_EXTRA_DETAILS: 'profile/extra-details/:userId',
      UPGRADE_TO_TUTOR: 'profile/upgrade-tutor/:userId',
    },
    apiTag: 'User',
  },  course: {
    controllerName: 'course',
    pathNames: {
      CREATE: 'create',
    },
    apiTag: 'Course',
  },};

export const COOKIE_CONSTANTS = {
  REFRESH_TOKEN_NAME: 'refreshToken',
  MAX_AGE_DAYS: 7,
  ABSOLUTE_MAX_AGE_DAYS: 30,
  PATH: '/auth',
  SAME_SITE: 'none' as const,
};

export const AUTH_CONSTANTS = {
  BEARER_PREFIX: 'Bearer',
};

export const SWAGGER_DESCRIPTION = {
  authenticateSingleSignOn: 'Authenticate user using Google Single Sign-On (SSO) by providing a valid Google ID token.',
  sendOtp: 'Send a one-time password (OTP) to the specified email address for authentication purposes.',
  verifyOtp: 'Verify the provided OTP for the specified email address to authenticate the user.',
  refreshToken: 'Refresh the access token using a valid refresh token stored in an HTTP-only cookie.',
  logout: 'Logout the user by invalidating the refresh token stored in the HTTP-only cookie.',
  resendOtp: 'Resend a one-time password (OTP) to the specified email address for authentication purposes. This endpoint is rate-limited to prevent abuse.',
  addExtraDetails: 'Update user profile with extra details such as full name, bio, interests, location, profession, and learning goals.',
  upgradeToTutor: 'Upgrade a user from student to tutor by submitting PAN verification, bank details, and optional professional info.',
  createCourse: 'Create a new course as an authenticated tutor, storing creator details in the course service without cross-table joins.',
};

export const HTTP_STATUS_CODES = {
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
  OK: 200,
  CREATED: 201,
  TOO_MANY_REQUESTS: 429,
};

export const USER_SWAGGER = {
  addExtraDetailsSuccess: {
    status: HTTP_STATUS_CODES.OK,
    description: 'User extra details added successfully',
    schema: {
      properties: {
        email: { type: 'string' },
        role: { type: 'string' },
        full_name: { type: 'string' },
        bio: { type: 'string' },
      },
    },
  },
  upgradeToTutorSuccess: {
    status: HTTP_STATUS_CODES.OK,
    description: 'User successfully upgraded to tutor',
    schema: {
      properties: {
        user: {
          properties: {
            email: { type: 'string' },
            role: { type: 'string', enum: ['tutor'] },
            tutor_profile: { type: 'string' },
          },
        },
        tutorProfile: {
          properties: {
            user_id: { type: 'string' },
            is_verified: { type: 'boolean' },
            job_title: { type: 'string' },
            company: { type: 'string' },
          },
        },
      },
    },
  },
  badRequest: {
    status: HTTP_STATUS_CODES.BAD_REQUEST,
    description: 'Invalid input data',
  },
  unauthorized: {
    status: HTTP_STATUS_CODES.UNAUTHORIZED,
    description: 'Unauthorized - Missing or invalid JWT token',
  },
};

export const COURSE_SWAGGER = {
  createSuccess: {
    status: HTTP_STATUS_CODES.CREATED,
    description: 'Course created successfully',
    schema: {
      properties: {
        _id: { type: 'string' },
        title: { type: 'string' },
        description: { type: 'string' },
        category: { type: 'string' },
        price: { type: 'number' },
        duration: { type: 'number' },
        tags: { type: 'array', items: { type: 'string' } },
        created_by: {
          properties: {
            user_id: { type: 'string' },
            email: { type: 'string' },
            role: { type: 'string' },
          },
        },
      },
    },
  },
  unauthorized: {
    status: HTTP_STATUS_CODES.UNAUTHORIZED,
    description: 'Unauthorized - Missing or invalid JWT token',
  },
};