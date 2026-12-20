import { Schema, model, type InferSchemaType } from 'mongoose'

const userSchema = new Schema(
  {
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    avatar: { type: String },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    achievements: [{ type: Schema.Types.ObjectId, ref: 'Achievement' }],
  },
  { timestamps: true },
)

export type UserDocument = InferSchemaType<typeof userSchema>
export const UserModel = model('User', userSchema)
