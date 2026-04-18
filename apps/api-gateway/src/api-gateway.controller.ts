import { Controller, Get } from '@nestjs/common';

import { HEALTH_CHECK_CONSTANTS } from './common/constants';

@Controller()
export class ApiGatewayController {
  constructor() {}

  @Get()
  gateWayHealthCheck(): string {
    return HEALTH_CHECK_CONSTANTS;
  }
}
