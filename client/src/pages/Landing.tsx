import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, BarChart3, Brain, ShieldCheck, Sparkles } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export function LandingPage() {
  return (
    <div className="min-h-dvh">
      <header className="mx-auto flex w-full max-w-screen-2xl items-center justify-between px-4 py-6">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-primary/15 ring-1 ring-primary/30" />
          <div className="leading-tight">
            <div className="text-sm font-semibold">RBDSim</div>
            <div className="text-xs text-muted-fg">Role-Based Decision Simulator</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link to="/login">
            <Button variant="ghost">Sign in</Button>
          </Link>
          <Link to="/register">
            <Button>
              Get started <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </header>

      <main className="mx-auto grid w-full max-w-screen-2xl grid-cols-1 gap-6 px-4 pb-16 pt-6 md:grid-cols-2 md:items-center">
        <div>
          <motion.div {...fadeUp} className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/40 px-3 py-1 text-xs text-muted-fg backdrop-blur-xl">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            Next-level learning through realistic decision pressure
          </motion.div>

          <motion.h1
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-5 text-balance text-4xl font-semibold tracking-tight md:text-5xl"
          >
            Simulate real-world roles.
            <span className="text-primary"> Make decisions.</span>
            <span className="text-muted-fg"> See consequences.</span>
          </motion.h1>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-4 max-w-prose text-pretty text-muted-fg"
          >
            Step into scenarios as a manager, engineer, or healthcare professional. Choose actions in branching paths and
            instantly see outcomes, long-term impacts, and a performance scorecard.
          </motion.p>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <Link to="/register">
              <Button size="lg">
                Start a simulation <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/app">
              <Button variant="secondary" size="lg">
                View demo dashboard
              </Button>
            </Link>
          </motion.div>

          <div className="mt-8 grid grid-cols-2 gap-3">
            <MiniStat label="Roles" value="3+" />
            <MiniStat label="Metrics" value="Time, Cost, Quality, Ethics" />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="grid gap-3"
        >
          <Card className="p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-sm font-semibold">Scenario preview</div>
                <div className="mt-1 text-sm text-muted-fg">
                  A critical incident occurs with limited resources. Choose what to do next.
                </div>
              </div>
              <div className="rounded-xl bg-primary/15 p-2 ring-1 ring-primary/30">
                <Brain className="h-5 w-5 text-primary" />
              </div>
            </div>
            <div className="mt-4 grid gap-2">
              <Choice text="Stabilize situation and communicate risk to stakeholders" />
              <Choice text="Optimize cost first and delay immediate action" />
              <Choice text="Escalate to expert team and re-plan timeline" />
            </div>
          </Card>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <FeatureCard
              icon={<ShieldCheck className="h-5 w-5 text-primary" />}
              title="Role-based constraints"
              desc="Decisions are shaped by responsibilities, regulations, and resources."
            />
            <FeatureCard
              icon={<BarChart3 className="h-5 w-5 text-primary" />}
              title="Analytics dashboard"
              desc="Visualize performance trends and learn from trade-offs."
            />
          </div>
        </motion.div>
      </main>
    </div>
  )
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border/60 bg-card/30 px-4 py-3 backdrop-blur-xl">
      <div className="text-xs text-muted-fg">{label}</div>
      <div className="mt-1 text-sm font-semibold">{value}</div>
    </div>
  )
}

function Choice({ text }: { text: string }) {
  return (
    <div className="cursor-pointer rounded-xl border border-border/60 bg-bg/20 px-3 py-2 text-sm text-muted-fg transition-all hover:bg-muted/30 hover:text-fg hover:-translate-y-0.5 active:translate-y-0">
      {text}
    </div>
  )
}

function FeatureCard({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode
  title: string
  desc: string
}) {
  return (
    <Card className="p-4">
      <div className="flex items-center gap-2">
        <div className="rounded-xl bg-primary/15 p-2 ring-1 ring-primary/30">
          {icon}
        </div>
        <div className="text-sm font-semibold">{title}</div>
      </div>
      <div className="mt-2 text-sm text-muted-fg">{desc}</div>
    </Card>
  )
}

