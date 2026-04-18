import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { ERROR_MESSAGES, AUTH_CONSTANTS } from '../constants';
import { ENV_KEYS } from '@skillyx/shared';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private jwtService: JwtService,
    private config: ConfigService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const token = this.extractTokenFromHeader(request);

    if (!token) {
      throw new UnauthorizedException(ERROR_MESSAGES.NO_TOKEN_PROVIDED);
    }

    try {
      const payload = await this.jwtService.verifyAsync(token, {
        secret: this.config.get(ENV_KEYS.JWT_ACCESS_TOKEN_SECRET),
      });
      request.user = payload;
    } catch {
      throw new UnauthorizedException(ERROR_MESSAGES.INVALID_TOKEN);
    }

    return true;
  }

  private extractTokenFromHeader(request: any): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === AUTH_CONSTANTS.BEARER_PREFIX ? token : undefined;
  }
}
