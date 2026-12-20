import { Schema, model, type InferSchemaType } from 'mongoose'

const scoreSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    gameId: { type: Schema.Types.ObjectId, ref: 'Game', required: true },
    score: { type: Number, required: true },
    duration: { type: Number, required: true },
    date: { type: Date, default: Date.now },
  },
  { timestamps: true },
)

scoreSchema.index({ gameId: 1, score: -1 })
scoreSchema.index({ userId: 1, gameId: 1 })

export type ScoreDocument = InferSchemaType<typeof scoreSchema>
export const ScoreModel = model('Score', scoreSchema)
