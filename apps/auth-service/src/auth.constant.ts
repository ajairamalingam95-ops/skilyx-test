export const ERROR_MESSAGES = {
    INVALID_TOKEN_PAYLOAD: 'Invalid token payload',
    INVALID_GOOGLE_TOKEN: 'Invalid Google ID token',
    NO_TOKEN_PROVIDED: 'No token provided',
    INVALID_TOKEN: 'Invalid token',
    INVALID_REFRESH_TOKEN: 'Invalid refresh token',
    INVALID_OR_EXPIRED_OTP: 'Invalid or expired OTP',
    OTP_EXPIRED: 'OTP expired',
    INVALID_OTP: 'Invalid OTP',
    TOO_MANY_ATTEMPTS: 'Too many failed attempts',
    NO_OTP_REQUEST: 'No OTP request found for this email',
    INVALID_TOKEN_FORMAT: 'Invalid token format',
    TOKEN_EXPIRED: 'Token expired. Expired at:',
    AUDIENCE_MISMATCH: 'Audience mismatch. Expected:',
    SESSION_EXPIRED: 'Session expired. Please login again.',
    TOO_MANY_SESSIONS: 'Too many active sessions. Please login again.',
    GOOGLE_AUTH_NOT_CONFIGURED: 'Google authentication is not configured',
};

export const RESPONSE_MESSAGES = {
    OTP_SENT: 'OTP sent successfully',
    GOOGLE_SIGNON_SUCCESS: 'Google sign-in successful',    
    OTP_RESENT: 'OTP resent successfully',
    LOGIN_SUCCESS: 'Login successful',
    LOGOUT_SUCCESS: 'Logged out successfully',
    TOKEN_REFRESHED: 'Token refreshed successfully',
    OTP_VERIFIED: 'OTP verified successfully',
};

export const AUTH_CONSTANTS = {
  OTP_EXPIRY_MINUTES: 5,
  OTP_MAX_ATTEMPTS: 3,
  OTP_LENGTH: 6,
  OTP_MIN_VALUE: 100000,
  OTP_MAX_VALUE: 900000,
  HASH_ALGORITHM: 'sha256',
  BEARER_PREFIX: 'Bearer',
  PROVIDER_GOOGLE: 'google',
  PROVIDER_OTP: 'otp',
  USER_ROLE_DEFAULT: 'user',
  MILLISECONDS_PER_MINUTE: 60 * 1000,
};
