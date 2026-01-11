import { Hono } from 'hono'
import { serveStatic } from 'hono/bun'
import repositoryRoutes from './api/repositories'

const app = new Hono()

app.get('/', serveStatic({ path: './index.html' }))

app.get('/api/health', (c) => c.json({ status: 'ok', service: 'opencode-conductor' }))

app.route('/', repositoryRoutes)

export default {
  port: 3000,
  fetch: app.fetch,
}