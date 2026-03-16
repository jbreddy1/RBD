import { Card } from '../components/ui/Card'

export function AnalyticsPage() {
  return (
    <div className="grid gap-4">
      <div>
        <div className="text-xs text-muted-fg">Insights</div>
        <div className="mt-1 text-2xl font-semibold tracking-tight">Analytics</div>
        <div className="mt-1 text-sm text-muted-fg">
          Next: real metrics aggregation per decision (time/cost/quality/ethics) + cohort comparison.
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-4">
          <div className="text-sm font-semibold">Strengths</div>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-fg">
            <li>Fast decision-making under pressure</li>
            <li>Strong quality-first tendency</li>
          </ul>
        </Card>
        <Card className="p-4">
          <div className="text-sm font-semibold">Watch-outs</div>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-fg">
            <li>Cost spikes on high-risk branches</li>
            <li>Stakeholder satisfaction varies by role</li>
          </ul>
        </Card>
      </div>
    </div>
  )
}

