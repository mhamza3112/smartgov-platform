import app from './app.js'
import logger from './utils/logger.js'

const PORT = process.env.PORT || 5000
const HOST = process.env.HOST || '0.0.0.0'

const server = app.listen(PORT, HOST, () => {
  logger.info(`✅ Server running on http://${HOST}:${PORT}`)
  logger.info(`📊 Metrics endpoint: http://${HOST}:9090/metrics`)
  logger.info(`🏥 Health check: http://${HOST}:${PORT}/health`)
})

// Handle graceful shutdown
process.on('SIGTERM', () => {
  logger.info('SIGTERM received. Shutting down gracefully...')
  server.close(() => {
    logger.info('Server closed')
    process.exit(0)
  })
})

process.on('SIGINT', () => {
  logger.info('SIGINT received. Shutting down gracefully...')
  server.close(() => {
    logger.info('Server closed')
    process.exit(0)
  })
})

export default server
