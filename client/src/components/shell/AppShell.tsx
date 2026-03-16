import { Link, NavLink, Outlet } from 'react-router-dom'
import { BarChart3, BookOpen, LayoutDashboard, LogOut, User } from 'lucide-react'
import { cn } from '../../lib/cn'
import { Button } from '../ui/Button'
import { useAuth } from '../../app/AuthContext'

const nav = [
  { to: '/app', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/app/scenarios', label: 'Scenarios', icon: BookOpen },
  { to: '/app/analytics', label: 'Analytics', icon: BarChart3 },
]

export function AppShell() {
  const { user, logout } = useAuth()

  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-30 border-b border-border/70 bg-bg/40 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-screen-2xl items-center justify-between px-4 py-3">
          <Link to="/" className="group flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-primary/15 ring-1 ring-primary/30 transition group-hover:bg-primary/20 group-hover:ring-primary/40" />
            <div className="leading-tight">
              <div className="text-sm font-semibold">RBDSim</div>
              <div className="text-xs text-muted-fg">Decision Simulator</div>
            </div>
          </Link>
          <div className="flex items-center gap-2">
            {user ? (
              <div className="hidden text-xs text-muted-fg sm:block">
                <div className="font-medium text-fg">{user.name}</div>
                <div className="capitalize">{user.role}</div>
              </div>
            ) : null}
            <Button variant="ghost" className="hidden sm:inline-flex" type="button">
              <User className="h-4 w-4" />
              Profile
            </Button>
            <Button
              variant="secondary"
              type="button"
              onClick={() => {
                void logout()
              }}
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-screen-2xl grid-cols-1 gap-4 px-4 py-5 md:grid-cols-[260px_1fr]">
        <aside className="rounded-xl border border-border/70 bg-card/50 p-2 backdrop-blur-xl md:sticky md:top-[76px] md:h-[calc(100dvh-96px)]">
          <nav className="grid gap-1">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={(item as any).end}
                className={({ isActive }) =>
                  cn(
                    'relative flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-muted-fg transition-all hover:bg-muted/35 hover:text-fg hover:translate-x-0.5',
                    isActive &&
                      'bg-muted/50 text-fg ring-1 ring-border/60 before:absolute before:left-2 before:h-2 before:w-2 before:rounded-full before:bg-primary before:shadow-[0_0_0_4px_rgba(168,85,247,.15)]',
                  )
                }
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 rounded-xl border border-border/60 bg-bg/30 p-3 text-xs text-muted-fg">
            <div className="font-medium text-fg">Pro tip</div>
            <div className="mt-1">
              Every decision updates your scorecard (time, cost, quality, ethics).
            </div>
          </div>
        </aside>

        <main className="min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

