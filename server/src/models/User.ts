import { Schema, model, type Document } from 'mongoose'

export type UserRole = 'student' | 'admin'

export interface UserDocument extends Document {
  name: string
  email: string
  passwordHash: string
  role: UserRole
  createdAt: Date
  updatedAt: Date
}

const userSchema = new Schema<UserDocument>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['student', 'admin'], default: 'student' },
  },
  { timestamps: true },
)

export const User = model<UserDocument>('User', userSchema)

