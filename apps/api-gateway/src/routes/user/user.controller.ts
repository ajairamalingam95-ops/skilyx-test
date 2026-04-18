import { Controller, Post, Body, Param, UseGuards } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { Inject } from '@nestjs/common';
import { ApiBearerAuth, ApiTags, ApiOperation, ApiResponse, ApiParam, ApiBody } from '@nestjs/swagger';
import { firstValueFrom } from 'rxjs';
import { APP_SERVICE_ROUTES, API_GATEWAY_NAME, AddUserExtraDetailsDto, UpgradeToTutorDto } from '@skillyx/shared';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { APP_ROUTES, HTTP_STATUS_CODES, SWAGGER_DESCRIPTION, USER_SWAGGER } from '../../common/constants';

@ApiTags(APP_ROUTES.user.apiTag)
@Controller(APP_ROUTES.user.controllerName)
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('JWT-auth')
export class UserController {
  constructor(
    @Inject(API_GATEWAY_NAME.USER_SERVICE)
    private readonly userServiceClient: ClientProxy,
  ) {}

  @Post('profile/extra-details/:userId')
  @ApiOperation({
    summary: 'Add extra user details',
    description: SWAGGER_DESCRIPTION.addExtraDetails,
  })
  @ApiParam({
    name: 'userId',
    type: 'string',
    required: true,
    description: 'The ID of the user to update',
  })
  @ApiBody({ type: AddUserExtraDetailsDto })
  @ApiResponse(USER_SWAGGER.addExtraDetailsSuccess)
  @ApiResponse(USER_SWAGGER.badRequest)
  @ApiResponse(USER_SWAGGER.unauthorized)
  async addExtraDetails(
    @Param('userId') userId: string,
    @Body() extraDetails: AddUserExtraDetailsDto,
  ) {
    return await firstValueFrom(
      this.userServiceClient.send(APP_SERVICE_ROUTES.user.addExtraDetails, {
        id: userId,
        extraDetails,
      }),
    );
  }

  @Post('profile/upgrade-tutor/:userId')
  @ApiOperation({
    summary: 'Upgrade user to tutor',
    description: SWAGGER_DESCRIPTION.upgradeToTutor,
  })
  @ApiParam({
    name: 'userId',
    type: 'string',
    required: true,
    description: 'The ID of the user to upgrade to tutor',
  })
  @ApiBody({ type: UpgradeToTutorDto })
  @ApiResponse(USER_SWAGGER.upgradeToTutorSuccess)
  @ApiResponse({
    status: HTTP_STATUS_CODES.BAD_REQUEST,
    description: 'Invalid input or user already a tutor',
  })
  @ApiResponse(USER_SWAGGER.unauthorized)
  async upgradeToTutor(
    @Param('userId') userId: string,
    @Body() payload: UpgradeToTutorDto,
  ) {
    return await firstValueFrom(
      this.userServiceClient.send(APP_SERVICE_ROUTES.user.upgradeToTutor, {
        id: userId,
        ...payload,
      }),
    );
  }
}
