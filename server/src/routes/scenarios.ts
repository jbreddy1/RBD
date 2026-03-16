import { Router } from 'express'
import { z } from 'zod'
import { requireAuth, requireAdmin } from '../auth/middleware'
import { Attempt } from '../models/Attempt'
import { Scenario } from '../models/Scenario'

export const scenariosRouter = Router()

const impactSchema = z.object({
  time: z.number(),
  cost: z.number(),
  quality: z.number(),
  ethics: z.number(),
})

const nodeSchema = z.object({
  id: z.string(),
  prompt: z.string(),
  options: z.array(
    z.object({
      id: z.string(),
      label: z.string(),
      nextNodeId: z.string().optional(),
    }),
  ),
  impacts: impactSchema,
  terminal: z.boolean().optional(),
})

const scenarioSchema = z.object({
  title: z.string().min(3),
  description: z.string().optional(),
  recommendedRole: z.string().optional(),
  difficulty: z.enum(['easy', 'medium', 'hard']).optional(),
  entryNodeId: z.string(),
  nodes: z.array(nodeSchema).min(1),
})

// Public list (requires auth but any role)
scenariosRouter.get('/', requireAuth, async (_req, res) => {
  const scenarios = await Scenario.find({}, { title: 1, description: 1, recommendedRole: 1, difficulty: 1 }).sort({
    createdAt: -1,
  })
  res.json({ ok: true, scenarios })
})

// Details for running
scenariosRouter.get('/:id', requireAuth, async (req, res) => {
  const scenario = await Scenario.findById(req.params.id)
  if (!scenario) return res.status(404).json({ ok: false, error: 'NOT_FOUND' })
  res.json({ ok: true, scenario })
})

// Admin CRUD
scenariosRouter.get('/admin/all', requireAdmin, async (_req, res) => {
  const scenarios = await Scenario.find().sort({ createdAt: -1 })
  res.json({ ok: true, scenarios })
})

scenariosRouter.post('/admin', requireAdmin, async (req, res) => {
  const body = scenarioSchema.safeParse(req.body)
  if (!body.success) {
    return res.status(400).json({ ok: false, error: body.error.flatten() })
  }
  const created = await Scenario.create(body.data)
  res.status(201).json({ ok: true, scenario: created })
})

scenariosRouter.put('/admin/:id', requireAdmin, async (req, res) => {
  const body = scenarioSchema.safeParse(req.body)
  if (!body.success) {
    return res.status(400).json({ ok: false, error: body.error.flatten() })
  }
  const updated = await Scenario.findByIdAndUpdate(req.params.id, body.data, { new: true })
  if (!updated) return res.status(404).json({ ok: false, error: 'NOT_FOUND' })
  res.json({ ok: true, scenario: updated })
})

scenariosRouter.delete('/admin/:id', requireAdmin, async (req, res) => {
  await Scenario.findByIdAndDelete(req.params.id)
  res.json({ ok: true })
})

// --- Runner endpoints ---

function computeScore(impacts: z.infer<typeof impactSchema>) {
  // Simple weighted sum; you can tweak later.
  const raw = impacts.quality * 0.4 + impacts.ethics * 0.3 - impacts.time * 0.15 - impacts.cost * 0.15
  return Math.round(raw)
}

scenariosRouter.post('/:id/start', requireAuth, async (req, res) => {
  const scenario = await Scenario.findById(req.params.id)
  if (!scenario) return res.status(404).json({ ok: false, error: 'NOT_FOUND' })
  const entry = scenario.nodes.find((n) => n.id === scenario.entryNodeId)
  if (!entry) return res.status(500).json({ ok: false, error: 'ENTRY_NODE_MISSING' })

  const metrics = { time: 0, cost: 0, quality: 0, ethics: 0, score: 0 }
  res.json({
    ok: true,
    run: {
      scenarioId: scenario.id,
      metrics,
      node: entry,
      steps: [] as { nodeId: string; optionId: string }[],
      finished: false,
    },
  })
})

const stepSchema = z.object({
  nodeId: z.string(),
  optionId: z.string(),
  metrics: impactSchema.extend({ score: z.number() }),
  steps: z.array(
    z.object({
      nodeId: z.string(),
      optionId: z.string(),
    }),
  ),
})

scenariosRouter.post('/:id/step', requireAuth, async (req, res) => {
  const scenario = await Scenario.findById(req.params.id)
  if (!scenario) return res.status(404).json({ ok: false, error: 'NOT_FOUND' })

  const body = stepSchema.safeParse(req.body)
  if (!body.success) {
    return res.status(400).json({ ok: false, error: body.error.flatten() })
  }

  const current = scenario.nodes.find((n) => n.id === body.data.nodeId)
  if (!current) return res.status(400).json({ ok: false, error: 'NODE_NOT_FOUND' })
  const option = current.options.find((o) => o.id === body.data.optionId)
  if (!option) return res.status(400).json({ ok: false, error: 'OPTION_NOT_FOUND' })

  const nextMetrics = {
    time: body.data.metrics.time + current.impacts.time,
    cost: body.data.metrics.cost + current.impacts.cost,
    quality: body.data.metrics.quality + current.impacts.quality,
    ethics: body.data.metrics.ethics + current.impacts.ethics,
  }
  const score = computeScore(nextMetrics)

  const steps = [...body.data.steps, { nodeId: current.id, optionId: option.id }]

  if (!option.nextNodeId || current.terminal) {
    await Attempt.create({
      userId: req.userId!,
      scenarioId: scenario.id,
      steps,
      metrics: { ...nextMetrics, score },
    })
    return res.json({
      ok: true,
      finished: true,
      metrics: { ...nextMetrics, score },
      steps,
    })
  }

  const nextNode = scenario.nodes.find((n) => n.id === option.nextNodeId)
  if (!nextNode) {
    return res.status(400).json({ ok: false, error: 'NEXT_NODE_NOT_FOUND' })
  }

  res.json({
    ok: true,
    finished: false,
    metrics: { ...nextMetrics, score },
    steps,
    node: nextNode,
  })
})

