import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type CourseDocument = Course & Document;

@Schema({ timestamps: true })
export class Course {
  @Prop({ required: true })
  title!: string;

  @Prop({ required: true })
  description!: string;

  @Prop({ required: true })
  category!: string;

  @Prop({ required: true })
  price!: number;

  @Prop({ required: true })
  duration!: number;

  @Prop({ type: [String], default: [] })
  tags!: string[];

  @Prop({
    type: {
      user_id: { type: String, required: true },
      email: { type: String, required: true },
      role: { type: String, required: false },
    },
    required: true,
  })
  created_by!: {
    user_id: string;
    email: string;
    role?: string;
  };
}

export const CourseSchema = SchemaFactory.createForClass(Course);
