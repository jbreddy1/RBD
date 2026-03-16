import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { useState } from 'react'
import { useAuth } from '../app/AuthContext'

export function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [preferredRole, setPreferredRole] = useState('Manager')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    try {
      await register({
        name,
        email,
        password,
        preferredRole: preferredRole.toLowerCase(),
      })
      navigate('/app', { replace: true })
    } catch (err: any) {
      const msg = err?.response?.data?.error ?? 'Unable to create account'
      setError(typeof msg === 'string' ? msg : 'Unable to create account')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-dvh px-4 py-10">
      <div className="mx-auto max-w-md">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="mb-6 text-center">
            <div className="mx-auto mb-3 h-11 w-11 rounded-2xl bg-primary/15 ring-1 ring-primary/30" />
            <div className="text-2xl font-semibold tracking-tight">Create your account</div>
            <div className="mt-1 text-sm text-muted-fg">Pick a role and start simulating real decisions.</div>
          </div>

          <Card className="p-5">
            <form className="grid gap-3" onSubmit={handleSubmit}>
              <Field
                label="Full name"
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <Field
                label="Email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Field
                label="Password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <label className="grid gap-1.5">
                <div className="text-xs font-medium text-muted-fg">Role</div>
                <select
                  className="h-11 rounded-xl border border-border/70 bg-bg/30 px-3 text-sm text-fg outline-none backdrop-blur-xl focus:ring-2 focus:ring-ring/70"
                  value={preferredRole}
                  onChange={(e) => setPreferredRole(e.target.value)}
                >
                  <option>Manager</option>
                  <option>Engineer</option>
                  <option>Healthcare</option>
                </select>
              </label>

              {error ? <div className="text-xs text-red-400">{error}</div> : null}
              <Button className="mt-2" type="submit" disabled={submitting}>
                {submitting ? 'Creating account…' : 'Create account'}
              </Button>
            </form>

            <div className="mt-4 text-center text-sm text-muted-fg">
              Already have an account?{' '}
              <Link className="text-fg underline decoration-border underline-offset-4 hover:decoration-primary" to="/login">
                Sign in
              </Link>
            </div>
            <div className="mt-4 text-center">
              <Link className="text-xs text-muted-fg hover:text-fg" to="/">
                Back to landing
              </Link>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}

function Field({
  label,
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="grid gap-1.5">
      <div className="text-xs font-medium text-muted-fg">{label}</div>
      <input
        {...props}
        className="h-11 rounded-xl border border-border/70 bg-bg/30 px-3 text-sm text-fg outline-none backdrop-blur-xl placeholder:text-muted-fg/70 focus:ring-2 focus:ring-ring/70"
      />
    </label>
  )
}

