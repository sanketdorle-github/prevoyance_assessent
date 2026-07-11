const { validationResult } = require('express-validator');
const { sendError } = require('../utils/apiResponse');

/**
 * Takes an array of express-validator validation chains, runs them all,
 * and if any fail, short-circuits the request with a consistent, user-friendly
 * error response. Otherwise passes control to the next handler.
 *
 * Usage: router.post('/', validate(createTaskValidator), controller.createTask)
 */
const validate = (validations) => {
  return async (req, res, next) => {
    // Run every validation chain for this route
    await Promise.all(validations.map((validation) => validation.run(req)));

    const result = validationResult(req);
    if (result.isEmpty()) {
      return next();
    }

    // Reshape express-validator's default error format into something
    // simpler and friendlier for the frontend to render field-by-field.
    const formattedErrors = result.array({ onlyFirstError: true }).map((err) => ({
      field: err.path,
      message: err.msg,
    }));

    return sendError(res, {
      statusCode: 422,
      message: 'Validation failed. Please check the highlighted fields.',
      errors: formattedErrors,
    });
  };
};

module.exports = validate;
