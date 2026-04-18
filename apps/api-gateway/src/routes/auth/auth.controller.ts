import { Body, Controller, Inject, Post, Res, Request, UseGuards } from '@nestjs/common';
import { API_GATEWAY_NAME, ApiCommonAuthDocs, APP_SERVICE_ROUTES, COOKIE_CONSTANTS, IGoogleSignonDto, SendOtpDto, VerifyOtpDto } from '@skillyx/shared';
import { ClientProxy } from '@nestjs/microservices/client/client-proxy';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { firstValueFrom } from 'rxjs';
import { Response } from 'express';

import { APP_ROUTES, HTTP_STATUS_CODES, JWT_AUTH, SWAGGER_DESCRIPTION } from '../../common/constants';
import { Throttle } from '@nestjs/throttler';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { BaseController } from '../../common/base.controller';
import { RESPONSE_MESSAGES } from '../../../../auth-service/src/auth.constant';


@ApiTags(APP_ROUTES.auth.apiTag)
@Controller(APP_ROUTES.auth.controllerName)
export class AuthController extends BaseController {

    constructor(
        @Inject(API_GATEWAY_NAME.AUTH_SERVICE)
        private authServiceClient: ClientProxy,
    ) {
        super();
    }

    @Post(APP_ROUTES.auth.pathNames.GOOGLE_SIGNIN)
    @ApiCommonAuthDocs(
        SWAGGER_DESCRIPTION.authenticateSingleSignOn,
        RESPONSE_MESSAGES.GOOGLE_SIGNON_SUCCESS,
        [HTTP_STATUS_CODES.BAD_REQUEST, HTTP_STATUS_CODES.INTERNAL_SERVER_ERROR]
    )
    public async authenticateSingleSignOn(
        @Body() data: IGoogleSignonDto,
        @Res({ passthrough: true }) response: Response,
    ) {
        const result = await firstValueFrom(
            this.authServiceClient.send(APP_SERVICE_ROUTES.auth.authenticateSingleSignOn, data)
        );
        if (result.refreshToken) {
            this.setRefreshTokenCookie(response, result.refreshToken);
        }
        return result;
    }

    @Post(APP_ROUTES.auth.pathNames.SEND_OTP)
    @ApiCommonAuthDocs(
        SWAGGER_DESCRIPTION.sendOtp,
        RESPONSE_MESSAGES.OTP_SENT,
        [HTTP_STATUS_CODES.BAD_REQUEST, HTTP_STATUS_CODES.INTERNAL_SERVER_ERROR]
    )
    public async sendOtp(@Body() data: SendOtpDto) {
        return await firstValueFrom(
            this.authServiceClient.send(APP_SERVICE_ROUTES.auth.sendOtp, data)
        );
    }

    @Post(APP_ROUTES.auth.pathNames.RESEND_OTP)
    @Throttle({ default: { limit: 5, ttl: 60000 } })
    @ApiCommonAuthDocs(
        SWAGGER_DESCRIPTION.resendOtp,
        RESPONSE_MESSAGES.OTP_RESENT,
        [HTTP_STATUS_CODES.BAD_REQUEST, HTTP_STATUS_CODES.INTERNAL_SERVER_ERROR, HTTP_STATUS_CODES.TOO_MANY_REQUESTS]
    )
    public async resendOtp(@Body() data: SendOtpDto) {
        return await firstValueFrom(
            this.authServiceClient.send(APP_SERVICE_ROUTES.auth.resendOtp, data)
        );
    }


    @Post(APP_ROUTES.auth.pathNames.VERIFY_OTP)
    @Throttle({ default: { limit: 5, ttl: 60000 } })
    @ApiCommonAuthDocs(
        SWAGGER_DESCRIPTION.verifyOtp,
        RESPONSE_MESSAGES.OTP_VERIFIED,
        [HTTP_STATUS_CODES.BAD_REQUEST, HTTP_STATUS_CODES.INTERNAL_SERVER_ERROR, HTTP_STATUS_CODES.TOO_MANY_REQUESTS]
    )
    public async verifyOtp(
        @Body() data: VerifyOtpDto,
        @Res({ passthrough: true }) response: Response,
    ) {
        const result = await firstValueFrom(
            this.authServiceClient.send(APP_SERVICE_ROUTES.auth.verifyOtp, data)
        );
        if (result.refreshToken) this.setRefreshTokenCookie(response, result.refreshToken);
        return result;
    }

    @Post(APP_ROUTES.auth.pathNames.REFRESH_TOKEN)
    @ApiCommonAuthDocs(
        SWAGGER_DESCRIPTION.refreshToken,
        RESPONSE_MESSAGES.TOKEN_REFRESHED,
        [HTTP_STATUS_CODES.UNAUTHORIZED, HTTP_STATUS_CODES.INTERNAL_SERVER_ERROR]
    )
    public async refreshToken(
        @Request() request: any,
        @Res({ passthrough: true }) response: Response,
    ) {
        const token = request.cookies?.refreshToken;
        const result = await firstValueFrom(
            this.authServiceClient.send(APP_SERVICE_ROUTES.auth.refreshToken, { refreshToken: token })
        );
        if (result.refreshToken) this.setRefreshTokenCookie(response, result.refreshToken);
        return result;
    }

    @Post(APP_ROUTES.auth.pathNames.LOGOUT)
    @UseGuards(JwtAuthGuard)
    @ApiCommonAuthDocs(
        SWAGGER_DESCRIPTION.logout,
        RESPONSE_MESSAGES.LOGOUT_SUCCESS,
        [HTTP_STATUS_CODES.UNAUTHORIZED, HTTP_STATUS_CODES.INTERNAL_SERVER_ERROR]
    )
    public async logout(@Res({ passthrough: true }) response: Response) {
        response.clearCookie(COOKIE_CONSTANTS.REFRESH_TOKEN_NAME, {
            path: COOKIE_CONSTANTS.PATH
        });
        return await firstValueFrom(this.authServiceClient.send(APP_SERVICE_ROUTES.auth.logout, {}));
    }
}
