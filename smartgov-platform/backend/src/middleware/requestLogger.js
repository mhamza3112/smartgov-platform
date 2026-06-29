import logger from '../utils/logger.js'

function requestLogger(req, _res, next) {
  const start = Date.now()
  const { method, url, ip } = req

  // Log on response finish
  const onFinish = () => {
    const duration = Date.now() - start
    const status = res.statusCode

    logger.info({
      method,
      url,
      status,
      ip,
      duration: `${duration}ms`,
    })

    res.removeListener('finish', onFinish)
  }

  res.on('finish', onFinish)
  next()
}

export default requestLogger
