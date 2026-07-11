const { body, param, query } = require('express-validator');

const STATUS_VALUES = ['Pending', 'In Progress', 'Completed'];
const PRIORITY_VALUES = ['Low', 'Medium', 'High'];

/**
 * Shared helper: checks a due_date string is not in the past.
 * Compares calendar dates only (ignores time-of-day) so "today" is valid.
 */
const isNotInThePast = (value) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const dueDate = new Date(value);
  if (dueDate < today) {
    throw new Error('Due date cannot be in the past');
  }
  return true;
};

// ---- POST /api/tasks ----
const createTaskValidator = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required')
    .bail()
    .isLength({ min: 3, max: 150 })
    .withMessage('Title must be between 3 and 150 characters'),

  body('description')
    .trim()
    .notEmpty()
    .withMessage('Description is required'),

  body('status')
    .optional()
    .trim()
    .isIn(STATUS_VALUES)
    .withMessage(`Status must be one of: ${STATUS_VALUES.join(', ')}`),

  body('priority')
    .optional()
    .trim()
    .isIn(PRIORITY_VALUES)
    .withMessage(`Priority must be one of: ${PRIORITY_VALUES.join(', ')}`),

  body('due_date')
    .optional({ checkFalsy: true })
    .isISO8601()
    .withMessage('Due date must be a valid date (YYYY-MM-DD)')
    .bail()
    .custom(isNotInThePast),
];

// ---- PUT /api/tasks/:id ----
const updateTaskValidator = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('Task id must be a positive integer'),

  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required')
    .bail()
    .isLength({ min: 3, max: 150 })
    .withMessage('Title must be between 3 and 150 characters'),

  body('description')
    .trim()
    .notEmpty()
    .withMessage('Description is required'),

  body('status')
    .notEmpty()
    .withMessage('Status is required')
    .bail()
    .isIn(STATUS_VALUES)
    .withMessage(`Status must be one of: ${STATUS_VALUES.join(', ')}`),

  body('priority')
    .notEmpty()
    .withMessage('Priority is required')
    .bail()
    .isIn(PRIORITY_VALUES)
    .withMessage(`Priority must be one of: ${PRIORITY_VALUES.join(', ')}`),

  body('due_date')
    .optional({ checkFalsy: true })
    .isISO8601()
    .withMessage('Due date must be a valid date (YYYY-MM-DD)')
    .bail()
    .custom(isNotInThePast),
];

// ---- GET /api/tasks/:id and DELETE /api/tasks/:id ----
const taskIdValidator = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('Task id must be a positive integer'),
];

// ---- GET /api/tasks (list, pagination, filter, search) ----
const listTasksValidator = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),

  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100'),

  query('status')
    .optional()
    .isIn(STATUS_VALUES)
    .withMessage(`Status filter must be one of: ${STATUS_VALUES.join(', ')}`),

  query('priority')
    .optional()
    .isIn(PRIORITY_VALUES)
    .withMessage(`Priority filter must be one of: ${PRIORITY_VALUES.join(', ')}`),

  query('search')
    .optional()
    .trim()
    .isLength({ max: 150 })
    .withMessage('Search term is too long'),
];

// ---- POST /api/tasks/bulk-delete ----
const bulkDeleteValidator = [
  body('ids')
    .isArray({ min: 1 })
    .withMessage('ids must be a non-empty array of task ids')
    .bail()
    .custom((ids) => {
      if (!ids.every((id) => Number.isInteger(id) && id > 0)) {
        throw new Error('All task ids must be positive integers');
      }
      return true;
    }),
];

module.exports = {
  STATUS_VALUES,
  PRIORITY_VALUES,
  createTaskValidator,
  updateTaskValidator,
  taskIdValidator,
  listTasksValidator,
  bulkDeleteValidator,
};

