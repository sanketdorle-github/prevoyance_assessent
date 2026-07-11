const { sendError } = require('../utils/apiResponse');

/**
 * Centralized error handler. Any error passed to next(err) — whether thrown
 * by asyncHandler-wrapped controllers, services, or PostgreSQL — ends up here.
 * Must be registered LAST, after all routes.
 */
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  // Known, expected errors (AppError) already carry the right status code/message.
  if (err.isOperational) {
    return sendError(res, { statusCode: err.statusCode, message: err.message });
  }

  // Common PostgreSQL error codes translated into friendlier responses.
  if (err.code === '23505') {
    return sendError(res, { statusCode: 409, message: 'A record with these details already exists.' });
  }
  if (err.code === '23503') {
    return sendError(res, { statusCode: 409, message: 'This operation violates a data relationship constraint.' });
  }
  if (err.code === '22P02') {
    return sendError(res, { statusCode: 400, message: 'Invalid data format supplied in the request.' });
  }

  // Anything else is unexpected — log the full error server-side for debugging,
  // but never leak internals (stack traces, SQL, etc.) to the client.
  console.error('Unexpected error:', err);
  return sendError(res, {
    statusCode: 500,
    message: 'An unexpected error occurred. Please try again later.',
  });
}

/**
 * 404 handler for routes that don't match any defined endpoint.
 */
function notFoundHandler(req, res) {
  return sendError(res, {
    statusCode: 404,
    message: `Route ${req.method} ${req.originalUrl} not found.`,
  });
}

module.exports = { errorHandler, notFoundHandler };
