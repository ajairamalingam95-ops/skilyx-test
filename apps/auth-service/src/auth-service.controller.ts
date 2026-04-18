import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { AuthService } from './auth-service.service';
import { APP_SERVICE_ROUTES } from '@skillyx/shared';

@Controller()
export class AuthServiceController {
  constructor(private readonly authService: AuthService) {}

  @MessagePattern(APP_SERVICE_ROUTES.auth.authenticateSingleSignOn)
  async authenticateSingleSignOn(@Payload() data: { email: string; password: string }) {
    return this.authService.validateUser(data.email, data.password);
  }

  @MessagePattern(APP_SERVICE_ROUTES.auth.refreshToken)
  async refreshToken(@Payload() data: { refreshToken: string }) {
    return this.authService.refreshToken(data.refreshToken);
  }

  @MessagePattern(APP_SERVICE_ROUTES.auth.sendOtp)
  async sendOtp(@Payload() data: { email: string }) {
    return this.authService.sendOtp(data.email);
  }

  @MessagePattern(APP_SERVICE_ROUTES.auth.resendOtp)
  async resendOtp(@Payload() data: { email: string }) {
    return this.authService.resendOtp(data.email);
  }

  @MessagePattern(APP_SERVICE_ROUTES.auth.logout)
  async logout(@Payload() data: { refreshToken: string }) {
    return this.authService.logout(data.refreshToken);
  }

  @MessagePattern(APP_SERVICE_ROUTES.auth.verifyOtp)
  async verifyOtp(@Payload() data: { token: string, email: string }) {
    return this.authService.verifyOtp(data.email, data.token);
  }
}
