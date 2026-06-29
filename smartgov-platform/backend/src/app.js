import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import logger from './utils/logger.js'
import errorHandler from './middleware/errorHandler.js'
import requestLogger from './middleware/requestLogger.js'

// Load environment variables
dotenv.config()

const app = express()

// ========================================================================
// Middleware
// ========================================================================

// Request logging
app.use(requestLogger)

// CORS
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    credentials: true,
  })
)

// Body parsing
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ limit: '10mb', extended: true }))

// ========================================================================
// Routes
// ========================================================================

// Health checks
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.get('/health/db', async (_req, res) => {
  try {
    // TODO: Check database connectivity
    res.json({ status: 'ok', database: 'connected' })
  } catch (error) {
    res.status(503).json({ status: 'error', database: 'disconnected' })
  }
})

// API Routes (placeholder)
app.get('/api/v1', (_req, res) => {
  res.json({
    message: 'SmartGov API v1',
    endpoints: {
      auth: '/api/v1/auth',
      users: '/api/v1/users',
      services: '/api/v1/services',
      applications: '/api/v1/applications',
    },
  })
})

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ error: 'Not Found' })
})

// Error handling
app.use(errorHandler)

export default app
