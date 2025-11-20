import express from 'express'
import helmet from 'helmet'
import cors from 'cors'
import morgan from 'morgan'
import path from 'path'
import { fileURLToPath } from 'url'
import dotenv from 'dotenv'

import apiRouter from './routes/index.js'
import authRouter from './routes/auth.routes.js'
import { requireAuth, scopedArrayFilter } from './middlewares/auth.js'

dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
app.set('env', process.env.NODE_ENV || 'development')
const isDev = app.get('env') !== 'production'

app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }))
app.use(cors({ origin: true, credentials: true }))
app.use(morgan(isDev ? 'dev' : 'combined'))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get('/health', (_req, res) => res.json({ ok: true }))
app.use('/auth', authRouter)
app.use('/api/v1', requireAuth, scopedArrayFilter, apiRouter)
const clientDist = path.join(__dirname, '..', 'client', 'dist')
app.use(express.static(clientDist))
app.get('*', (req, res) => {
  if (req.path.startsWith('/api/') || req.path.startsWith('/auth/')) {
    return res.status(404).json({ error: 'Not found' })
  }
  return res.sendFile(path.join(clientDist, 'index.html'))
})

app.use((err, _req, res, _next) => {
  console.error('Unhandled:', err)
  res.status(err.status || 500).json({ error: err.message || 'Server error', ...(isDev ? { stack: err.stack } : {}) })
})

export default app
