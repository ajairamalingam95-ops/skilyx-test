import { Controller, Get } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { UserServiceService } from './user-service.service';
import { APP_SERVICE_ROUTES } from '@skillyx/shared';

@Controller()
export class UserServiceController {
  constructor(private readonly userServiceService: UserServiceService) {}

  @Get()
  getHello(): string {
    return this.userServiceService.getHello();
  }

  @MessagePattern(APP_SERVICE_ROUTES.user.findByEmail)
  async findByEmail(@Payload() payload: { email: string }) {
    return this.userServiceService.findByEmail(payload.email);
  }

  @MessagePattern(APP_SERVICE_ROUTES.user.findById)
  async findById(@Payload() payload: { id: string }) {
    return this.userServiceService.findById(payload.id);
  }

  @MessagePattern(APP_SERVICE_ROUTES.user.create)
  async create(@Payload() payload: Partial<import('./schemas/user.schema').User>) {
    return this.userServiceService.create(payload);
  }

  @MessagePattern(APP_SERVICE_ROUTES.user.updateById)
  async updateById(@Payload() payload: { id: string; update: Partial<import('./schemas/user.schema').User> }) {
    return this.userServiceService.updateById(payload.id, payload.update);
  }

  @MessagePattern(APP_SERVICE_ROUTES.user.addExtraDetails)
  async addExtraDetails(@Payload() payload: { id: string; extraDetails: Partial<import('./schemas/user.schema').User> }) {
    return this.userServiceService.addExtraDetails(payload.id, payload.extraDetails);
  }

  @MessagePattern(APP_SERVICE_ROUTES.user.upgradeToTutor)
  async upgradeToTutor(
    @Payload()
    payload: {
      id: string;
      pan_number: string;
      bank_details: { account_no: string; ifsc: string };
      job_title?: string;
      company?: string;
      industry?: string;
      years_of_exp?: number;
      portfolio_url?: string;
    },
  ) {
    return this.userServiceService.upgradeToTutor(payload.id, payload);
  }

  @MessagePattern(APP_SERVICE_ROUTES.user.clearRefreshTokenByHash)
  async clearRefreshTokenByHash(@Payload() payload: { refresh_token_hash: string }) {
    return this.userServiceService.clearRefreshTokenByHash(payload.refresh_token_hash);
  }
}
