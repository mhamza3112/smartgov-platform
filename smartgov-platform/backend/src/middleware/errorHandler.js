import logger from '../utils/logger.js'

function errorHandler(err, _req, res, _next) {
  logger.error({
    message: err.message,
    stack: err.stack,
    status: err.status || 500,
  })

  const status = err.status || 500
  const message = err.message || 'Internal Server Error'

  res.status(status).json({
    error: {
      message,
      status,
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
    },
  })
}

export default errorHandler
