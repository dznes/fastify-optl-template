import 'dotenv/config'
import { z } from 'zod'

const envSchema = z.object({
  PORT: z.number().optional().default(3001),
})

const _env = envSchema.safeParse(process.env)
if (_env.success === false) {
  console.error('Initialization ERROR: Invalid enviroment variables!', _env.error.format())
  throw new Error('Invalid enviroment variables')
}

export const env = _env.data
