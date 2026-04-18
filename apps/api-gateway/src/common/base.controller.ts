import { Response } from 'express';
import { COOKIE_CONSTANTS } from './constants';
import { HttpException } from '@nestjs/common';

export abstract class BaseController {
  protected setRefreshTokenCookie(response: Response, refreshToken: string): void {
    const cookieOptions = {
      httpOnly: true,
      secure: true,
      sameSite: COOKIE_CONSTANTS.SAME_SITE,
      maxAge: COOKIE_CONSTANTS.MAX_AGE_DAYS * 24 * 60 * 60 * 1000,
      path: COOKIE_CONSTANTS.PATH,
    };

    response.cookie(COOKIE_CONSTANTS.REFRESH_TOKEN_NAME, refreshToken, cookieOptions);
  }

  protected clearRefreshTokenCookie(response: Response): void {
    response.clearCookie(COOKIE_CONSTANTS.REFRESH_TOKEN_NAME, { 
      path: COOKIE_CONSTANTS.PATH 
    });
  }

  protected successResponse(message: string, data: any = null) {
    return {
      status: true,
      message,
      data
    };
  }

  protected errorResponse(message: string, statusCode: number, data: any = null) {
    throw new HttpException(
      {
        status: false,
        statusCode,
        message,
        data
      },
      statusCode
    );
  }
}
