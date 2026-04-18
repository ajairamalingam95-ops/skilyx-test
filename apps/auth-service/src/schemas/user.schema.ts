import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email!: string;

  @Prop({ required: true, default: 'user' })
  role!: string;

  @Prop({ default: null })
  provider?: string;

  @Prop({ type: String, default: null })
  provider_subject?: string;

  @Prop({ type: Date, default: null })
  last_login_at?: Date;

  @Prop({ type: String, default: null })
  refresh_token_hash?: string;

  @Prop({ type: Date, default: null })
  refresh_token_created_at?: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);
