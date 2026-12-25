import { Schema, model, type InferSchemaType, type Types } from 'mongoose'

const scoreSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    gameId: { type: String, required: true },
    score: { type: Number, required: true },
    duration: { type: Number, required: true },
    date: { type: Date, default: Date.now },
  },
  {
    timestamps: true,
    toJSON: {
      versionKey: false,
      transform: (_doc, raw) => {
        const ret = raw as Record<string, unknown>
        ret.id = String(ret._id)
        delete ret._id
        if (ret.userId) {
          ret.userId = String(ret.userId)
        }
        delete ret.date
      },
    },
  },
)

scoreSchema.index({ gameId: 1, score: -1 })
scoreSchema.index({ userId: 1, gameId: 1 })

export interface ScoreFields {
  userId?: Types.ObjectId | null
  gameId: string
  score: number
  duration: number
  date: Date
}

export type ScoreDocument = InferSchemaType<typeof scoreSchema>
export const ScoreModel = model<ScoreFields>('Score', scoreSchema)
