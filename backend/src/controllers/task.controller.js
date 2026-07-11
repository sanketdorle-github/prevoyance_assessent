const taskService = require('../services/task.service');
const { sendSuccess } = require('../utils/apiResponse');

/**
 * GET /api/tasks
 */
async function getTasks(req, res) {
  const page = req.query.page ? parseInt(req.query.page, 10) : 1;
  const limit = req.query.limit ? parseInt(req.query.limit, 10) : 10;
  const { status, priority, search } = req.query;

  const { tasks, meta } = await taskService.listTasks({ page, limit, status, priority, search });

  return sendSuccess(res, {
    statusCode: 200,
    message: 'Tasks fetched successfully',
    data: tasks,
    meta,
  });
}

/**
 * GET /api/tasks/:id
 */
async function getTaskById(req, res) {
  const task = await taskService.getTaskById(req.params.id);

  return sendSuccess(res, {
    statusCode: 200,
    message: 'Task fetched successfully',
    data: task,
  });
}

/**
 * POST /api/tasks
 */
async function createTask(req, res) {
  const { title, description, status, priority, due_date } = req.body;

  const task = await taskService.createTask({ title, description, status, priority, due_date });

  return sendSuccess(res, {
    statusCode: 201,
    message: 'Task created successfully',
    data: task,
  });
}

/**
 * PUT /api/tasks/:id
 */
async function updateTask(req, res) {
  const { title, description, status, priority, due_date } = req.body;

  const task = await taskService.updateTask(req.params.id, {
    title,
    description,
    status,
    priority,
    due_date,
  });

  return sendSuccess(res, {
    statusCode: 200,
    message: 'Task updated successfully',
    data: task,
  });
}

/**
 * DELETE /api/tasks/:id
 */
async function deleteTask(req, res) {
  await taskService.deleteTask(req.params.id);

  return sendSuccess(res, {
    statusCode: 200,
    message: 'Task deleted successfully',
    data: { id: Number(req.params.id) },
  });
}

/**
 * GET /api/tasks/stats
 */
async function getDashboardStats(req, res) {
  const stats = await taskService.getDashboardStats();

  return sendSuccess(res, {
    statusCode: 200,
    message: 'Dashboard stats fetched successfully',
    data: stats,
  });
}

/**
 * POST /api/tasks/bulk-delete
 */
async function bulkDeleteTasks(req, res) {
  const { ids } = req.body;
  const deletedIds = await taskService.bulkDeleteTasks(ids);

  return sendSuccess(res, {
    statusCode: 200,
    message: 'Tasks bulk deleted successfully',
    data: { deletedIds },
  });
}

module.exports = {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  getDashboardStats,
  bulkDeleteTasks,
};

