import { Router } from 'express'
import { z } from 'zod'
import bcrypt from 'bcryptjs'
import { User } from '../models/User'
import { signAuthToken } from '../auth/jwt'
import { requireAuth } from '../auth/middleware'

export const authRouter = Router()

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  role: z.enum(['student', 'admin']).default('student'),
})

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
})

function setAuthCookie(res: import('express').Response, token: string) {
  res.cookie('auth', token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  })
}

authRouter.post('/register', async (req, res) => {
  const body = z
    .object({
      name: registerSchema.shape.name,
      email: registerSchema.shape.email,
      password: registerSchema.shape.password,
      // frontend will send 'manager'/'engineer'/'healthcare' as preferredRole; role is student/admin
      preferredRole: z.enum(['manager', 'engineer', 'healthcare']).optional(),
    })
    .safeParse(req.body)

  if (!body.success) {
    return res.status(400).json({ ok: false, error: body.error.flatten() })
  }

  const existing = await User.findOne({ email: body.data.email })
  if (existing) {
    return res.status(400).json({ ok: false, error: 'EMAIL_IN_USE' })
  }

  const passwordHash = await bcrypt.hash(body.data.password, 10)
  const user = await User.create({
    name: body.data.name,
    email: body.data.email,
    passwordHash,
    role: 'student',
  })

  const token = signAuthToken(user)
  setAuthCookie(res, token)

  return res.status(201).json({
    ok: true,
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
  })
})

authRouter.post('/login', async (req, res) => {
  const body = loginSchema.safeParse(req.body)

  if (!body.success) {
    return res.status(400).json({ ok: false, error: body.error.flatten() })
  }

  const user = await User.findOne({ email: body.data.email })
  if (!user) {
    return res.status(400).json({ ok: false, error: 'INVALID_CREDENTIALS' })
  }

  const valid = await bcrypt.compare(body.data.password, user.passwordHash)
  if (!valid) {
    return res.status(400).json({ ok: false, error: 'INVALID_CREDENTIALS' })
  }

  const token = signAuthToken(user)
  setAuthCookie(res, token)

  return res.json({
    ok: true,
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
  })
})

authRouter.post('/logout', (_req, res) => {
  res.clearCookie('auth', { path: '/' })
  return res.json({ ok: true })
})

authRouter.get('/me', requireAuth, async (req, res) => {
  if (!req.userId) return res.status(401).json({ ok: false, error: 'UNAUTHENTICATED' })
  const user = await User.findById(req.userId)
  if (!user) return res.status(401).json({ ok: false, error: 'UNAUTHENTICATED' })

  return res.json({
    ok: true,
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
  })
})

