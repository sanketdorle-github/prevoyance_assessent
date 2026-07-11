const express = require('express');
const router = express.Router();

const taskController = require('../controllers/task.controller');
const asyncHandler = require('../middlewares/asyncHandler');
const validate = require('../middlewares/validate');
const {
  createTaskValidator,
  updateTaskValidator,
  taskIdValidator,
  listTasksValidator,
  bulkDeleteValidator,
} = require('../validators/task.validator');

// GET /api/tasks?page=&limit=&status=&priority=&search=
router.get('/', validate(listTasksValidator), asyncHandler(taskController.getTasks));

// GET /api/tasks/stats
router.get('/stats', asyncHandler(taskController.getDashboardStats));

// POST /api/tasks/bulk-delete
router.post('/bulk-delete', validate(bulkDeleteValidator), asyncHandler(taskController.bulkDeleteTasks));

// GET /api/tasks/:id
router.get('/:id', validate(taskIdValidator), asyncHandler(taskController.getTaskById));

// POST /api/tasks
router.post('/', validate(createTaskValidator), asyncHandler(taskController.createTask));

// PUT /api/tasks/:id
router.put('/:id', validate(updateTaskValidator), asyncHandler(taskController.updateTask));

// DELETE /api/tasks/:id
router.delete('/:id', validate(taskIdValidator), asyncHandler(taskController.deleteTask));


module.exports = router;
