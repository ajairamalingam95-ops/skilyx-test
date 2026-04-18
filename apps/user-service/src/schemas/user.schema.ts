import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, HydratedDocument, Types } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema({
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
})
export class User {
  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email!: string;

  @Prop({ required: true, enum: ['student', 'tutor'], default: 'student' })
  role!: 'student' | 'tutor';

  @Prop({ type: String, default: null })
  provider?: string | null;

  @Prop({ type: String, default: null })
  provider_subject?: string | null;

  @Prop({ type: String, default: null })
  full_name?: string | null;

  @Prop({ type: String, required: false, unique: true, sparse: true })
  username?: string | null;

  @Prop({ type: String, default: null })
  profile_photo?: string | null;

  @Prop({ type: String, default: null })
  location?: string | null;

  @Prop({ type: String, default: null })
  timezone?: string | null;

  @Prop({ type: String, default: null })
  bio?: string | null;

  @Prop({ type: [String], default: [] })
  languages!: string[];

  @Prop({ type: [String], default: [] })
  interests!: string[];

  @Prop({ type: String, default: null })
  profession?: string | null;

  @Prop({ type: String, default: null })
  exp_level?: string | null;

  @Prop({ type: [String], default: [] })
  learning_goals!: string[];

  @Prop({ type: Types.ObjectId, ref: 'TutorProfile', default: null })
  tutor_profile?: Types.ObjectId | null;

  @Prop({ type: Date, default: null })
  last_login_at?: Date | null;

  @Prop({ type: String, default: null })
  refresh_token_hash?: string | null;

  @Prop({ type: Date, default: null })
  refresh_token_created_at?: Date | null;
}

export const UserSchema = SchemaFactory.createForClass(User);
