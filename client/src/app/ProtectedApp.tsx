import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from './AuthContext'
import { Card } from '../components/ui/Card'

export function ProtectedApp({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="flex min-h-dvh items-center justify-center px-4">
        <Card className="px-6 py-4 text-sm text-muted-fg">Loading your workspace…</Card>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return <>{children}</>
}

