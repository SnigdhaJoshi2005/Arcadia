import { Schema, model, type InferSchemaType } from 'mongoose'

const achievementSchema = new Schema(
  {
    name: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    icon: { type: String, required: true },
  },
  {
    timestamps: true,
    toJSON: {
      versionKey: false,
      transform: (_doc, raw) => {
        const ret = raw as Record<string, unknown>
        ret.id = String(ret._id)
        delete ret._id
      },
    },
  },
)

export interface AchievementFields {
  name: string
  description: string
  icon: string
}

export type AchievementDocument = InferSchemaType<typeof achievementSchema>
export const AchievementModel = model<AchievementFields>('Achievement', achievementSchema)
