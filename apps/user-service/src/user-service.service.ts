import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as crypto from 'crypto';
import { User, UserDocument } from './schemas/user.schema';
import { TutorProfile, TutorProfileDocument } from './schemas/tutor-profile.schema';

@Injectable()
export class UserServiceService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
    @InjectModel(TutorProfile.name) private readonly tutorProfileModel: Model<TutorProfileDocument>,
  ) {}

  getHello(): string {
    return 'Hello World!';
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await this.userModel.findOne({ email }).exec();
    return user ? user.toJSON() : null;
  }

  async findById(id: string): Promise<User | null> {
    const user = await this.userModel.findById(id).exec();
    return user ? user.toJSON() : null;
  }

  async create(createUser: Partial<User>): Promise<User> {
    const created = await this.userModel.create(createUser);
    return created.toJSON();
  }

  async updateById(id: string, update: Partial<User>): Promise<User | null> {
    const updated = await this.userModel.findByIdAndUpdate(id, update, { new: true }).exec();
    return updated ? updated.toJSON() : null;
  }

  async clearRefreshTokenByHash(hash: string): Promise<User | null> {
    const updated = await this.userModel
      .findOneAndUpdate(
        { refresh_token_hash: hash },
        { refresh_token_hash: null, refresh_token_created_at: null },
        { new: true },
      )
      .exec();
    return updated ? updated.toJSON() : null;
  }

  async addExtraDetails(userId: string, extraDetails: Partial<User>): Promise<User | null> {
    return this.updateById(userId, extraDetails);
  }

  async upgradeToTutor(
    userId: string,
    payload: {
      pan_number: string;
      bank_details: { account_no: string; ifsc: string };
      job_title?: string;
      company?: string;
      industry?: string;
      years_of_exp?: number;
      portfolio_url?: string;
    },
  ): Promise<{ user: User | null; tutorProfile: any | null }> {
    const user = await this.findById(userId);
    if (!user) {
      throw new Error('User not found');
    }
    if (user.role === 'tutor') {
      throw new Error('User is already a tutor');
    }

    const panValidated = await this.verifyPanNumber(payload.pan_number);
    if (!panValidated) {
      throw new Error('PAN verification failed');
    }

    const tutorProfile = await this.tutorProfileModel.create({
      user_id: userId,
      pan_number: this.hashPanNumber(payload.pan_number),
      bank_details: payload.bank_details,
      job_title: payload.job_title ?? null,
      company: payload.company ?? null,
      industry: payload.industry ?? null,
      years_of_exp: payload.years_of_exp ?? null,
      portfolio_url: payload.portfolio_url ?? null,
      is_verified: true,
    });

    const updatedUser = await this.updateById(userId, {
      role: 'tutor',
      tutor_profile: tutorProfile._id,
    });

    return { user: updatedUser, tutorProfile: tutorProfile.toJSON() };
  }

  private async verifyPanNumber(pan: string): Promise<boolean> {
    // TODO: replace this placeholder with real PAN verification API integration.
    return Boolean(pan && pan.length > 0);
  }

  private hashPanNumber(pan: string): string {
    return crypto.createHash('sha256').update(pan).digest('hex');
  }
}
