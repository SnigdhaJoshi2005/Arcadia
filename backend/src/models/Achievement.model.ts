import { Schema, model, type InferSchemaType } from 'mongoose'

const achievementSchema = new Schema(
  {
    name: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    icon: { type: String, required: true },
  },
  { timestamps: true },
)

export type AchievementDocument = InferSchemaType<typeof achievementSchema>
export const AchievementModel = model('Achievement', achievementSchema)
