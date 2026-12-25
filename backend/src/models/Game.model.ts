import { Schema, model, type InferSchemaType } from 'mongoose'

const gameSchema = new Schema(
  {
    _id: { type: String },
    title: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    thumbnail: { type: String, default: '' },
    category: { type: String, required: true },
    active: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },
    comingSoon: { type: Boolean, default: false },
  },
  {
    timestamps: true,
    toJSON: {
      versionKey: false,
      transform: (_doc, raw) => {
        const ret = raw as Record<string, unknown>
        ret.id = ret._id
        delete ret._id
      },
    },
  },
)

export interface GameFields {
  _id: string
  title: string
  description: string
  thumbnail: string
  category: string
  active: boolean
  featured: boolean
  comingSoon: boolean
}

export type GameDocument = InferSchemaType<typeof gameSchema>
export const GameModel = model<GameFields>('Game', gameSchema)
