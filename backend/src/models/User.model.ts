import { Schema, model, type InferSchemaType, type Types } from 'mongoose'

const userSchema = new Schema(
  {
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    avatar: { type: String },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    achievements: [{ type: Schema.Types.ObjectId, ref: 'Achievement' }],
  },
  {
    timestamps: true,
    toJSON: {
      versionKey: false,
      transform: (_doc, raw) => {
        const ret = raw as Record<string, unknown>
        ret.id = String(ret._id)
        delete ret._id
        delete ret.passwordHash
        ret.achievements = ((ret.achievements ?? []) as unknown[]).map((item) => String(item))
      },
    },
  },
)

export interface UserFields {
  username: string
  email: string
  passwordHash: string
  avatar?: string | null
  role: 'user' | 'admin'
  achievements: Types.ObjectId[]
}

export type UserDocument = InferSchemaType<typeof userSchema>
export const UserModel = model<UserFields>('User', userSchema)
