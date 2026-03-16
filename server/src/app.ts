import cookieParser from 'cookie-parser'
import cors from 'cors'
import express from 'express'
import { env } from './env'
import { authRouter } from './routes/auth'
import { attachUser } from './auth/middleware'
import { scenariosRouter } from './routes/scenarios'

function parseOrigins(value?: string) {
  if (!value) return []
  return value
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
}

export function createApp() {
  const app = express()

  const origins = parseOrigins(env.CLIENT_ORIGIN)
  if (origins.length > 0) {
    app.use(
      cors({
        origin: origins,
        credentials: true,
      }),
    )
  }
  app.use(express.json({ limit: '1mb' }))
  app.use(cookieParser())
   // populate req.userId / req.userRole when cookie is present
  app.use(attachUser)

  app.get('/health', (_req, res) => {
    res.json({ ok: true, service: 'rbdsim-api' })
  })

  app.use('/api/auth', authRouter)
  app.use('/api/scenarios', scenariosRouter)

  return app
}

