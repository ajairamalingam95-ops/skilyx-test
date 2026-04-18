import { Controller, Post, Body, UseGuards, Req } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { Inject } from '@nestjs/common';
import { ApiBearerAuth, ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { firstValueFrom } from 'rxjs';
import { APP_SERVICE_ROUTES, API_GATEWAY_NAME , CreateCourseDto} from '@skillyx/shared';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { APP_ROUTES, HTTP_STATUS_CODES, COURSE_SWAGGER, SWAGGER_DESCRIPTION } from '../../common/constants';

@ApiTags(APP_ROUTES.course.apiTag)
@Controller(APP_ROUTES.course.controllerName)
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('JWT-auth')
export class CourseController {
  constructor(
    @Inject(API_GATEWAY_NAME.COURSE_SERVICE)
    private readonly courseServiceClient: ClientProxy,
  ) {}

  @Post(APP_ROUTES.course.pathNames.CREATE)
  @ApiOperation({
    summary: 'Create a course as a tutor',
    description: SWAGGER_DESCRIPTION.createCourse,
  })
  @ApiBody({ type: CreateCourseDto })
  @ApiResponse(COURSE_SWAGGER.createSuccess)
  @ApiResponse(COURSE_SWAGGER.unauthorized)
  async createCourse(
    @Req() request: any,
    @Body() payload: CreateCourseDto,
  ) {
    const user = request.user ?? {};
    const createdBy = {
      user_id: user.userId ?? user.id ?? '',
      email: user.email ?? '',
      role: user.role ?? undefined,
    };

    return await firstValueFrom(
      this.courseServiceClient.send(APP_SERVICE_ROUTES.course.create, {
        ...payload,
        created_by: createdBy,
      }),
    );
  }
}
