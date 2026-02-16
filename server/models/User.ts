import { Schema, model } from 'mongoose';

export const UserSchema = new Schema({
  email: { type: String, index: true }, // Optional for users, just a label
  label: { type: String, required: true },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

export const User = model('User', UserSchema);
