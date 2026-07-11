/**
 * Wraps an async route handler so that any rejected promise / thrown error
 * is automatically forwarded to Express's error-handling middleware via next(),
 * instead of requiring a try/catch block in every controller.
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;
