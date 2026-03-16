import { createBrowserRouter } from 'react-router-dom'
import { AppShell } from '../components/shell/AppShell'
import { AnalyticsPage } from '../pages/Analytics'
import { DashboardPage } from '../pages/Dashboard'
import { LandingPage } from '../pages/Landing'
import { LoginPage } from '../pages/Login'
import { RegisterPage } from '../pages/Register'
import { ScenariosPage } from '../pages/Scenarios'
import { ProtectedApp } from './ProtectedApp'
import { ScenarioRunPage } from '../pages/ScenarioRun'

export const router = createBrowserRouter([
  { path: '/', element: <LandingPage /> },
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <RegisterPage /> },
  {
    path: '/app',
    element: (
      <ProtectedApp>
        <AppShell />
      </ProtectedApp>
    ),
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'scenarios', element: <ScenariosPage /> },
      { path: 'scenarios/:id', element: <ScenarioRunPage /> },
      { path: 'analytics', element: <AnalyticsPage /> },
    ],
  },
])

