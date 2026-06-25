import { parseProfileCode } from '../utils/profileCode.js'

export function profileCodeParam(req, res, next) {
  const code = parseProfileCode(req.params.profileCode)
  if (!code) {
    return res.status(400).json({ message: 'Invalid profile code' })
  }
  req.profileCode = code
  next()
}

export function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next)
  }
}

export function errorHandler(err, req, res, next) {
  const status = err.status || 500
  res.status(status).json({
    message: err.message || 'Internal server error',
  })
}
