import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, HydratedDocument, Types } from 'mongoose';

export type TutorProfileDocument = HydratedDocument<TutorProfile>;

@Schema({
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
})
export class TutorProfile {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true, unique: true })
  user_id!: Types.ObjectId;

  @Prop({ type: String, required: true })
  pan_number!: string;

  @Prop({
    type: {
      account_no: { type: String, required: true },
      ifsc: { type: String, required: true },
    },
    required: true,
  })
  bank_details!: {
    account_no: string;
    ifsc: string;
  };

  @Prop({ type: String, default: null })
  job_title?: string | null;

  @Prop({ type: String, default: null })
  company?: string | null;

  @Prop({ type: String, default: null })
  industry?: string | null;

  @Prop({ type: Number, default: null })
  years_of_exp?: number | null;

  @Prop({ type: String, default: null })
  portfolio_url?: string | null;

  @Prop({ type: Boolean, default: false })
  is_verified!: boolean;
}

export const TutorProfileSchema = SchemaFactory.createForClass(TutorProfile);
