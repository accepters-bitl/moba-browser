import 'dotenv/config'
import Fastify from 'fastify'
import cors from '@fastify/cors'
import helmet from '@fastify/helmet'
import rateLimit from '@fastify/rate-limit'
import { Server } from 'colyseus'
import { WebSocketTransport } from '@colyseus/ws-transport'
import { z } from 'zod'
import { ArenaRoom } from './rooms/ArenaRoom.js'
const env = z
  .object({
    PORT: z.coerce.number().default(2567),
    NODE_ENV: z
      .enum(['development', 'test', 'production'])
      .default('development'),
    ALLOWED_ORIGINS: z.string().default('http://localhost:5173'),
  })
  .parse(process.env)
const app = Fastify({ logger: true })
await app.register(helmet)
await app.register(rateLimit, { max: 120, timeWindow: '1 minute' })
await app.register(cors, { origin: env.ALLOWED_ORIGINS.split(',') })
app.get('/health', async () => ({
  status: 'ok',
  service: 'miraculors-game-server',
  version: '0.1.0',
}))
const gameServer = new Server({
  transport: new WebSocketTransport({ server: app.server }),
})
gameServer.define('arena', ArenaRoom)
await gameServer.listen(env.PORT)
app.log.info(`Game server ready on ${env.PORT}`)
