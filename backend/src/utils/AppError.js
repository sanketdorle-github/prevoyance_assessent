/**
 * Custom error class for known/operational errors (e.g. not found, validation).
 * Lets the centralized error handler distinguish these from unexpected bugs
 * and respond with the correct HTTP status code and a clean message.
 */
class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;
