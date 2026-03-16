import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { ArrowRight, Flame, Timer, Wallet } from 'lucide-react'

const data = [
  { week: 'W1', score: 62 },
  { week: 'W2', score: 68 },
  { week: 'W3', score: 71 },
  { week: 'W4', score: 65 },
  { week: 'W5', score: 74 },
  { week: 'W6', score: 81 },
]

export function DashboardPage() {
  return (
    <div className="grid gap-4">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <div className="text-xs text-muted-fg">Overview</div>
          <div className="mt-1 text-2xl font-semibold tracking-tight">Your simulation scorecard</div>
          <div className="mt-1 text-sm text-muted-fg">
            This is a demo dashboard UI; next we’ll connect real scenario runs and analytics.
          </div>
        </div>
        <Button type="button">
          Start new scenario <ArrowRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Kpi title="Decision quality" value="81" suffix="/100" icon={<Flame className="h-4 w-4 text-primary" />} />
        <Kpi title="Time impact" value="-12" suffix="%" icon={<Timer className="h-4 w-4 text-primary" />} />
        <Kpi title="Cost impact" value="+6" suffix="%" icon={<Wallet className="h-4 w-4 text-primary" />} />
      </div>

      <Card className="p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-sm font-semibold">Performance trend</div>
            <div className="mt-1 text-sm text-muted-fg">Weekly composite score (time, cost, quality, ethics).</div>
          </div>
          <div className="text-xs text-muted-fg">Last 6 weeks</div>
        </div>

        <div className="mt-4 h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 12, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="scoreFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(168,85,247,.55)" />
                  <stop offset="100%" stopColor="rgba(168,85,247,0)" />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,.06)" vertical={false} />
              <XAxis dataKey="week" tick={{ fill: 'rgba(255,255,255,.55)', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'rgba(255,255,255,.55)', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  background: 'rgba(15, 15, 18, .85)',
                  border: '1px solid rgba(255,255,255,.08)',
                  borderRadius: 12,
                }}
                labelStyle={{ color: 'rgba(255,255,255,.75)' }}
              />
              <Area type="monotone" dataKey="score" stroke="rgba(168,85,247,1)" fill="url(#scoreFill)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card className="p-4">
          <div className="text-sm font-semibold">Recent scenarios</div>
          <div className="mt-2 grid gap-2">
            <Row title="Engineer: Incident response" meta="Outcome: fast recovery, higher cost" />
            <Row title="Manager: Stakeholder conflict" meta="Outcome: morale +, timeline -" />
            <Row title="Healthcare: Triage decision" meta="Outcome: ethics trade-off logged" />
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-sm font-semibold">Next recommended</div>
          <div className="mt-1 text-sm text-muted-fg">
            Based on your trend, try a scenario with stricter constraints and limited budget.
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button variant="secondary" type="button">
              Manager: Budget crisis
            </Button>
            <Button variant="ghost" type="button">
              View library
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}

function Kpi({
  title,
  value,
  suffix,
  icon,
}: {
  title: string
  value: string
  suffix?: string
  icon: React.ReactNode
}) {
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-xs text-muted-fg">{title}</div>
          <div className="mt-1 text-2xl font-semibold tracking-tight">
            {value}
            {suffix ? <span className="text-sm text-muted-fg"> {suffix}</span> : null}
          </div>
        </div>
        <div className="rounded-xl bg-primary/15 p-2 ring-1 ring-primary/30">{icon}</div>
      </div>
    </Card>
  )
}

function Row({ title, meta }: { title: string; meta: string }) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-xl border border-border/60 bg-bg/20 px-3 py-2">
      <div>
        <div className="text-sm font-medium">{title}</div>
        <div className="text-xs text-muted-fg">{meta}</div>
      </div>
      <div className="mt-0.5 text-xs text-muted-fg">View</div>
    </div>
  )
}

