import { useMutation, useQuery } from '@tanstack/react-query'
import { useParams } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { api } from '../lib/api'

interface ImpactVector {
  time: number
  cost: number
  quality: number
  ethics: number
  score: number
}

interface NodeOption {
  id: string
  label: string
  nextNodeId?: string
}

interface Node {
  id: string
  prompt: string
  options: NodeOption[]
  impacts: ImpactVector
  terminal?: boolean
}

interface RunState {
  node: Node
  metrics: ImpactVector
  steps: { nodeId: string; optionId: string }[]
  finished: boolean
}

export function ScenarioRunPage() {
  const { id } = useParams<{ id: string }>()

  const startQuery = useQuery({
    queryKey: ['scenario-run', id],
    enabled: Boolean(id),
    queryFn: async () => {
      const res = await api.post(`/scenarios/${id}/start`)
      return res.data.run as RunState
    },
  })

  const stepMutation = useMutation({
    mutationFn: async (optionId: string) => {
      if (!id || !startQuery.data) throw new Error('No scenario')
      const res = await api.post(`/scenarios/${id}/step`, {
        nodeId: startQuery.data.node.id,
        optionId,
        metrics: startQuery.data.metrics,
        steps: startQuery.data.steps,
      })
      return res.data as any
    },
    onSuccess(data) {
      if (!startQuery.data) return
      if (data.finished) {
        startQuery.setData({
          ...startQuery.data,
          metrics: data.metrics,
          steps: data.steps,
          finished: true,
        })
      } else {
        startQuery.setData({
          node: data.node,
          metrics: data.metrics,
          steps: data.steps,
          finished: false,
        } as RunState)
      }
    },
  })

  const run = startQuery.data

  if (startQuery.isLoading || !run) {
    return (
      <div className="grid gap-4">
        <Card className="p-4 text-sm text-muted-fg">Preparing scenario…</Card>
      </div>
    )
  }

  return (
    <div className="grid gap-4">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <div className="text-xs text-muted-fg">Scenario</div>
          <div className="mt-1 text-2xl font-semibold tracking-tight">{run.node.prompt}</div>
          <div className="mt-1 text-sm text-muted-fg">
            Choose one option. Each choice updates time, cost, quality, and ethics metrics.
          </div>
        </div>
      </div>

      <Card className="p-4">
        <div className="text-sm font-semibold">Options</div>
        <div className="mt-3 grid gap-2 md:grid-cols-2">
          {run.finished ? (
            <div className="text-sm text-muted-fg">
              Scenario finished. See your scorecard below and return to the library for another run.
            </div>
          ) : (
            run.node.options.map((opt) => (
              <Button
                key={opt.id}
                variant="secondary"
                type="button"
                disabled={stepMutation.isPending}
                onClick={() => stepMutation.mutate(opt.id)}
                className="justify-start text-left"
              >
                {opt.label}
              </Button>
            ))
          )}
        </div>
      </Card>

      <Card className="p-4">
        <div className="text-sm font-semibold">Live scorecard</div>
        <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4 text-xs">
          <Metric label="Time impact" value={run.metrics.time} />
          <Metric label="Cost impact" value={run.metrics.cost} />
          <Metric label="Quality" value={run.metrics.quality} />
          <Metric label="Ethics" value={run.metrics.ethics} />
        </div>
        <div className="mt-4 text-sm">
          Overall score:{' '}
          <span className="font-semibold text-primary">{run.metrics.score.toFixed(0)}</span>
        </div>
      </Card>
    </div>
  )
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl border border-border/60 bg-bg/20 px-3 py-2">
      <div className="text-[11px] text-muted-fg">{label}</div>
      <div className="mt-1 text-sm font-semibold">{value.toFixed(1)}</div>
    </div>
  )
}

