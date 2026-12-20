import { Schema, model, type InferSchemaType } from 'mongoose'

const gameSchema = new Schema(
  {
    title: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    thumbnail: { type: String },
    category: { type: String, required: true },
    active: { type: Boolean, default: true },
  },
  { timestamps: true },
)

export type GameDocument = InferSchemaType<typeof gameSchema>
export const GameModel = model('Game', gameSchema)
