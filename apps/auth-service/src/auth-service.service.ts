import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
  Inject,
} from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { OAuth2Client } from "google-auth-library";
import { JwtService } from "@nestjs/jwt";
import { ClientProxy } from "@nestjs/microservices";
import { firstValueFrom } from "rxjs";
import * as crypto from "crypto";
import { API_GATEWAY_NAME, APP_SERVICE_ROUTES, ENV_KEYS, JWT_CONSTANTS } from "@skillyx/shared";
import { AUTH_CONSTANTS, ERROR_MESSAGES, RESPONSE_MESSAGES } from "./auth.constant";
import { OtpService } from "./services/otp.service";
import { EmailService } from "./services/email.service";

@Injectable()
export class AuthService {
  private client?: OAuth2Client;
  private readonly clientId?: string;

  constructor(
    private readonly config: ConfigService,
    private readonly jwtService: JwtService,
    private readonly emailService: EmailService,
    @Inject(API_GATEWAY_NAME.USER_SERVICE)
    private readonly userServiceClient: ClientProxy,
    private readonly otpService: OtpService,
  ) {
    this.clientId = this.config.get<string>(ENV_KEYS.GOOGLE_WEB_CLIENT_ID);
    if (this.clientId) {
      this.client = new OAuth2Client(this.clientId);
    }
  }

  private async findUserByEmail(email: string) {
    return firstValueFrom(
      this.userServiceClient.send(APP_SERVICE_ROUTES.user.findByEmail, { email }),
    );
  }

  private async findUserById(id: string) {
    return firstValueFrom(
      this.userServiceClient.send(APP_SERVICE_ROUTES.user.findById, { id }),
    );
  }

  private async createUser(payload: Record<string, any>) {
    return firstValueFrom(
      this.userServiceClient.send(APP_SERVICE_ROUTES.user.create, payload),
    );
  }

  private async updateUserById(id: string, update: Record<string, any>) {
    return firstValueFrom(
      this.userServiceClient.send(APP_SERVICE_ROUTES.user.updateById, { id, update }),
    );
  }

  private async clearRefreshTokenByHash(hash: string) {
    return firstValueFrom(
      this.userServiceClient.send(APP_SERVICE_ROUTES.user.clearRefreshTokenByHash, {
        refresh_token_hash: hash,
      }),
    );
  }

  public async verifyGoogleToken(
    idToken: string,
  ): Promise<{ user: any; accessToken: string; refreshToken: string; isNewUser: boolean }> {
    try {
      const parts = idToken.split(".");
      if (parts.length !== JWT_CONSTANTS.TOKEN_PARTS_LENGTH) {
        throw new UnauthorizedException(ERROR_MESSAGES.INVALID_TOKEN_FORMAT);
      }

      const payload = JSON.parse(Buffer.from(parts[1], "base64").toString());
      const now = Math.floor(Date.now() / 1000);

      if (payload.exp && payload.exp < now) {
        throw new UnauthorizedException(
          `${ERROR_MESSAGES.TOKEN_EXPIRED} ${new Date(payload.exp * 1000).toISOString()}`,
        );
      }

      if (!this.clientId || !this.client) {
        throw new UnauthorizedException(ERROR_MESSAGES.GOOGLE_AUTH_NOT_CONFIGURED);
      }

      if (payload.aud !== this.clientId) {
        throw new UnauthorizedException(
          `${ERROR_MESSAGES.AUDIENCE_MISMATCH} ${this.clientId}, Got: ${payload.aud}`,
        );
      }

      const ticket = await this.client.verifyIdToken({
        idToken: idToken,
        audience: this.clientId,
      });
      const verifiedPayload = ticket.getPayload();

      if (!verifiedPayload || !verifiedPayload.email || !verifiedPayload.sub) {
        throw new UnauthorizedException(
          ERROR_MESSAGES.INVALID_TOKEN_PAYLOAD,
        );
      }

      let user = await this.findUserByEmail(verifiedPayload.email);
      let isNewUser = false;

      if (!user) {
        user = await this.createUser({
          email: verifiedPayload.email,
          provider: AUTH_CONSTANTS.PROVIDER_GOOGLE,
          provider_subject: verifiedPayload.sub,
          role: AUTH_CONSTANTS.USER_ROLE_DEFAULT,
          last_login_at: new Date(),
        });
        isNewUser = true;
      } else {
        const updatedUser = await this.updateUserById(user.id, {
          last_login_at: new Date(),
        });
        if (!updatedUser) {
          throw new UnauthorizedException(ERROR_MESSAGES.INVALID_TOKEN);
        }
        user = updatedUser;
      }

      const accessToken = this.generateAccessToken(user);
      const refreshToken = this.generateRefreshAccessToken(user);
      await this.storeRefreshToken(user.id, refreshToken, true);

      return { user, accessToken, refreshToken, isNewUser };
    } catch (error: any) {
      if (error instanceof UnauthorizedException) {
        throw error;
      }
      throw new UnauthorizedException(
        error.message || ERROR_MESSAGES.INVALID_GOOGLE_TOKEN,
      );
    }
  }

  public async validateUser(
    email: string,
    _password: string,
  ): Promise<{ user: any; accessToken: string; refreshToken: string; isNewUser: boolean }> {
    const user = await this.findUserByEmail(email);
    if (!user) {
      throw new UnauthorizedException(ERROR_MESSAGES.INVALID_TOKEN);
    }

    const accessToken = this.generateAccessToken(user);
    const refreshToken = this.generateRefreshAccessToken(user);
    await this.storeRefreshToken(user.id, refreshToken, true);

    return { user, accessToken, refreshToken, isNewUser: false };
  }

  public async logout(refreshToken?: string): Promise<{ message: string }> {
    if (refreshToken) {
      const tokenHash = this.hashValue(refreshToken);
      await this.clearRefreshTokenByHash(tokenHash);
    }

    return { message: RESPONSE_MESSAGES.LOGOUT_SUCCESS };
  }

  private hashValue(value: string): string {
    return crypto.createHash(AUTH_CONSTANTS.HASH_ALGORITHM).update(value).digest("hex");
  }

  private getOtpExpiryDate(): Date {
    return new Date(Date.now() + AUTH_CONSTANTS.OTP_EXPIRY_MINUTES * AUTH_CONSTANTS.MILLISECONDS_PER_MINUTE);
  }

  private generateAccessToken(user: any): string {
    return this.jwtService.sign({
      userId: user.id,
      email: user.email,
      role: user.role,
    });
  }

  private generateRefreshAccessToken(user: any): string {
    return this.jwtService.sign({
      userId: user.id,
      email: user.email,
      role: user.role,
    }, {
      secret: this.config.getOrThrow(ENV_KEYS.JWT_REFRESH_TOKEN_SECRET),
      expiresIn: this.config.getOrThrow(ENV_KEYS.JWT_REFRESH_TOKEN_EXPIRES),
    });
  }

  private async storeRefreshToken(userId: string, refreshToken: string, isNewToken: boolean = false): Promise<void> {
    const tokenHash = this.hashValue(refreshToken);
    const updateData: Record<string, any> = { refresh_token_hash: tokenHash };

    if (isNewToken) {
      updateData.refresh_token_created_at = new Date();
    }

    await this.updateUserById(userId, updateData);
  }

  public async refreshToken(refreshToken: string): Promise<{ accessToken: string; refreshToken: string; user: any }> {
    try {
      const payload = this.jwtService.verify(refreshToken, {
        secret: this.config.getOrThrow(ENV_KEYS.JWT_REFRESH_TOKEN_SECRET),
      });

      const user = await this.findUserById(payload.userId);
      if (!user) {
        throw new UnauthorizedException(ERROR_MESSAGES.INVALID_REFRESH_TOKEN);
      }

      const tokenHash = this.hashValue(refreshToken);
      if (user.refresh_token_hash !== tokenHash) {
        throw new UnauthorizedException(ERROR_MESSAGES.INVALID_REFRESH_TOKEN);
      }

      if (user.refresh_token_created_at) {
        const daysSinceCreation = Math.floor(
          (Date.now() - new Date(user.refresh_token_created_at).getTime()) / (1000 * 60 * 60 * 24)
        );

        if (daysSinceCreation >= 30) {
          await this.updateUserById(user.id, {
            refresh_token_hash: null,
            refresh_token_created_at: null,
          });
          throw new UnauthorizedException(ERROR_MESSAGES.SESSION_EXPIRED);
        }
      }

      const accessToken = this.generateAccessToken(user);
      const newRefreshToken = this.generateRefreshAccessToken(user);
      await this.storeRefreshToken(user.id, newRefreshToken, false);

      return { accessToken, refreshToken: newRefreshToken, user };
    } catch (error) {
      throw new UnauthorizedException(ERROR_MESSAGES.INVALID_REFRESH_TOKEN);
    }
  }

  public async sendOtp(email: string): Promise<{ message: string }> {
    const otp = await this.otpService.generateOtp(email);

    await this.emailService.sendOtpEmail(email, otp);

    return { message: RESPONSE_MESSAGES.OTP_SENT };
  }

  public async resendOtp(email: string): Promise<{ message: string }> {
    const existingOtp = this.otpService.getOtp(email);

    if (!existingOtp) {
      throw new BadRequestException(ERROR_MESSAGES.NO_OTP_REQUEST);
    }

    const otp = await this.otpService.generateOtp(email);

    await this.emailService.sendOtpEmail(email, otp);

    return { message: RESPONSE_MESSAGES.OTP_RESENT };
  }

  public async verifyOtp(
    email: string,
    otp: string,
  ): Promise<{ user: any; accessToken: string; refreshToken: string; isNewUser: boolean }> {
    const isOtpValidated = this.otpService.validateOtp(email, otp);

    if (!isOtpValidated) {
      throw new UnauthorizedException(ERROR_MESSAGES.INVALID_OR_EXPIRED_OTP);
    }

    let user = await this.findUserByEmail(email);
    let isNewUser = false;

    if (!user) {
      user = await this.createUser({
        email,
        provider: AUTH_CONSTANTS.PROVIDER_OTP,
        role: AUTH_CONSTANTS.USER_ROLE_DEFAULT,
        last_login_at: new Date(),
      });
      isNewUser = true;
    } else {
      const updatedUser = await this.updateUserById(user.id, {
        last_login_at: new Date(),
      });
      if (!updatedUser) {
        throw new UnauthorizedException(ERROR_MESSAGES.INVALID_TOKEN);
      }
      user = updatedUser;
    }

    const accessToken = this.generateAccessToken(user);
    const refreshToken = this.generateRefreshAccessToken(user);
    await this.storeRefreshToken(user.id, refreshToken, true);

    return { user, accessToken, refreshToken, isNewUser };
  }
}
