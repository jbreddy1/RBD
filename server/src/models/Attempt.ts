import { Schema, model, type Document } from 'mongoose'
import type { ImpactVector } from './Scenario'

export interface AttemptStep {
  nodeId: string
  optionId: string
}

export interface AttemptDocument extends Document {
  userId: string
  scenarioId: string
  steps: AttemptStep[]
  metrics: ImpactVector & { score: number }
  createdAt: Date
}

const attemptSchema = new Schema<AttemptDocument>(
  {
    userId: { type: String, required: true, index: true },
    scenarioId: { type: String, required: true, index: true },
    steps: [
      {
        nodeId: { type: String, required: true },
        optionId: { type: String, required: true },
      },
    ],
    metrics: {
      time: { type: Number, required: true },
      cost: { type: Number, required: true },
      quality: { type: Number, required: true },
      ethics: { type: Number, required: true },
      score: { type: Number, required: true },
    },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
)

export const Attempt = model<AttemptDocument>('Attempt', attemptSchema)

