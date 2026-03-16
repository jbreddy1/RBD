import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'

export function ScenariosPage() {
  return (
    <div className="grid gap-4">
      <div>
        <div className="text-xs text-muted-fg">Library</div>
        <div className="mt-1 text-2xl font-semibold tracking-tight">Scenarios</div>
        <div className="mt-1 text-sm text-muted-fg">
          Next: scenario builder + decision-tree engine + role constraints.
        </div>
      </div>

      <Card className="p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm font-semibold">Featured</div>
          <Button variant="secondary" type="button">
            Create scenario (admin)
          </Button>
        </div>
        <div className="mt-3 grid gap-2 md:grid-cols-2">
          <Scenario title="Manager: Crisis communication" meta="Difficulty: Medium · Metrics: morale, timeline" />
          <Scenario title="Engineer: Production incident" meta="Difficulty: Hard · Metrics: uptime, cost, quality" />
          <Scenario title="Healthcare: Triage under pressure" meta="Difficulty: Hard · Metrics: ethics, patient outcomes" />
          <Scenario title="Manager: Budget negotiation" meta="Difficulty: Easy · Metrics: cost, satisfaction" />
        </div>
      </Card>
    </div>
  )
}

function Scenario({ title, meta }: { title: string; meta: string }) {
  return (
    <div className="rounded-xl border border-border/60 bg-bg/20 p-3">
      <div className="text-sm font-medium">{title}</div>
      <div className="mt-1 text-xs text-muted-fg">{meta}</div>
    </div>
  )
}

