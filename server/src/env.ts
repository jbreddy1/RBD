import { z } from 'zod'

const EnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).optional(),
  PORT: z.coerce.number().default(8080),
  MONGODB_URI: z.string().min(1),
  JWT_SECRET: z.string().min(16),
  // Comma-separated list for CORS (only needed if frontend is on a different domain)
  CLIENT_ORIGIN: z.string().optional(),
})

export const env = EnvSchema.parse(process.env)

