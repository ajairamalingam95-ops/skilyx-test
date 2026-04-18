import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Course, CourseDocument } from './schemas/course.schema';

@Injectable()
export class CourseServiceService {
  constructor(
    @InjectModel(Course.name) private readonly courseModel: Model<CourseDocument>,
  ) {}

  async createCourse(course: Partial<Course> & { created_by: { user_id: string; email: string; role?: string } }) {
    const created = await this.courseModel.create(course);
    return created.toJSON();
  }
}
