import type { NextFunction, Request, Response } from 'express'
import { verifyAuthToken } from './jwt'
import { User } from '../models/User'

declare module 'express-serve-static-core' {
  interface Request {
    userId?: string
    userRole?: 'student' | 'admin'
  }
}

export async function attachUser(req: Request, _res: Response, next: NextFunction) {
  const token = req.cookies?.auth
  if (!token) return next()

  const payload = verifyAuthToken(token)
  if (!payload) return next()

  req.userId = payload.sub
  req.userRole = payload.role
  next()
}

export async function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (!req.userId) {
    return res.status(401).json({ ok: false, error: 'UNAUTHENTICATED' })
  }
  next()
}

export async function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (!req.userId) {
    return res.status(401).json({ ok: false, error: 'UNAUTHENTICATED' })
  }
  if (req.userRole !== 'admin') {
    return res.status(403).json({ ok: false, error: 'FORBIDDEN' })
  }
  next()
}

