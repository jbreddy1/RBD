import { Schema, model, type Document } from 'mongoose'

export interface ScenarioNodeOption {
  id: string
  label: string
  nextNodeId?: string
}

export interface ImpactVector {
  time: number
  cost: number
  quality: number
  ethics: number
}

export interface ScenarioNode {
  id: string
  prompt: string
  options: ScenarioNodeOption[]
  impacts: ImpactVector
  terminal?: boolean
}

export interface ScenarioDocument extends Document {
  title: string
  description?: string
  recommendedRole?: string
  difficulty?: 'easy' | 'medium' | 'hard'
  entryNodeId: string
  nodes: ScenarioNode[]
  createdBy?: string
  createdAt: Date
  updatedAt: Date
}

const scenarioSchema = new Schema<ScenarioDocument>(
  {
    title: { type: String, required: true },
    description: { type: String },
    recommendedRole: { type: String },
    difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'medium' },
    entryNodeId: { type: String, required: true },
    nodes: {
      type: [
        {
          id: { type: String, required: true },
          prompt: { type: String, required: true },
          options: [
            {
              id: { type: String, required: true },
              label: { type: String, required: true },
              nextNodeId: { type: String },
            },
          ],
          impacts: {
            time: { type: Number, required: true },
            cost: { type: Number, required: true },
            quality: { type: Number, required: true },
            ethics: { type: Number, required: true },
          },
          terminal: { type: Boolean, default: false },
        },
      ],
      default: [],
    },
    createdBy: { type: String },
  },
  { timestamps: true },
)

export const Scenario = model<ScenarioDocument>('Scenario', scenarioSchema)

