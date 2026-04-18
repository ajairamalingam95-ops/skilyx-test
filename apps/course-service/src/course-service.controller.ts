import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { CourseServiceService } from './course-service.service';
import { APP_SERVICE_ROUTES } from '@skillyx/shared';

@Controller()
export class CourseServiceController {
  constructor(private readonly courseServiceService: CourseServiceService) {}

  @MessagePattern(APP_SERVICE_ROUTES.course.create)
  async createCourse(
    @Payload()
    payload: {
      title: string;
      description: string;
      category: string;
      price: number;
      duration: number;
      tags?: string[];
      created_by: {
        user_id: string;
        email: string;
        role?: string;
      };
    },
  ) {
    return this.courseServiceService.createCourse(payload);
  }
}
