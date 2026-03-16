import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { api } from '../lib/api'

interface ScenarioSummary {
  _id: string
  title: string
  description?: string
  recommendedRole?: string
  difficulty?: string
}

export function ScenariosPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['scenarios'],
    queryFn: async () => {
      const res = await api.get('/scenarios')
      return res.data.scenarios as ScenarioSummary[]
    },
  })

  return (
    <div className="grid gap-4">
      <div>
        <div className="text-xs text-muted-fg">Library</div>
        <div className="mt-1 text-2xl font-semibold tracking-tight">Scenarios</div>
        <div className="mt-1 text-sm text-muted-fg">
          Choose a scenario to run. Each one contains a branching decision path and impact metrics.
        </div>
      </div>

      <Card className="p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm font-semibold">Available scenarios</div>
          <Button variant="secondary" type="button" as-child="true">
            <Link to="/app/admin/scenarios">Admin builder</Link>
          </Button>
        </div>
        <div className="mt-3 grid gap-2 md:grid-cols-2">
          {isLoading && <div className="text-sm text-muted-fg">Loading scenarios…</div>}
          {!isLoading && (!data || data.length === 0) && (
            <div className="text-sm text-muted-fg">
              No scenarios yet. If you are an admin, create one from the builder.
            </div>
          )}
          {data?.map((s) => (
            <Link key={s._id} to={`/app/scenarios/${s._id}`} className="block">
              <ScenarioCard scenario={s} />
            </Link>
          ))}
        </div>
      </Card>
    </div>
  )
}

function ScenarioCard({ scenario }: { scenario: ScenarioSummary }) {
  return (
    <div className="rounded-xl border border-border/60 bg-bg/20 p-3 transition hover:border-primary/60 hover:bg-muted/30">
      <div className="text-sm font-medium">{scenario.title}</div>
      {scenario.description ? (
        <div className="mt-1 text-xs text-muted-fg line-clamp-2">{scenario.description}</div>
      ) : null}
      <div className="mt-2 flex items-center gap-2 text-[11px] text-muted-fg">
        {scenario.recommendedRole ? <span className="capitalize">{scenario.recommendedRole}</span> : null}
        {scenario.difficulty ? <span>• {scenario.difficulty}</span> : null}
      </div>
    </div>
  )
}

