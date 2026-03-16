import jwt from 'jsonwebtoken'
import type { UserDocument } from '../models/User'
import { env } from '../env'

export interface AuthTokenPayload {
  sub: string
  role: UserDocument['role']
}

export function signAuthToken(user: UserDocument) {
  const payload: AuthTokenPayload = { sub: user.id, role: user.role }
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn: '7d' })
}

export function verifyAuthToken(token: string): AuthTokenPayload | null {
  try {
    return jwt.verify(token, env.JWT_SECRET) as AuthTokenPayload
  } catch {
    return null
  }
}

