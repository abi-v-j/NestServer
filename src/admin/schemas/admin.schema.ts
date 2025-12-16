import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Admin extends Document {
  @Prop({ required: true, trim: true })
  admin_name: string;

  @Prop({
    required: true,
    unique: true,
    lowercase: true,
    index: true,
  })
  admin_email: string;

  @Prop({ required: true, select: false })
  admin_password: string;
}

export const AdminSchema = SchemaFactory.createForClass(Admin);
