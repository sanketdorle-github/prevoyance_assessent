const pool = require('../config/db');
const AppError = require('../utils/AppError');

/**
 * Fetch a paginated, filtered, searchable list of tasks.
 * Sorted by created_at DESC (latest first) as required.
 * All values are passed as parameterized query args — never string-concatenated.
 */
async function listTasks({ page = 1, limit = 10, status, priority, search }) {
  const offset = (page - 1) * limit;

  const conditions = [];
  const values = [];

  if (status) {
    values.push(status);
    conditions.push(`status = $${values.length}`);
  }

  if (priority) {
    values.push(priority);
    conditions.push(`priority = $${values.length}`);
  }

  if (search) {
    values.push(`%${search}%`);
    conditions.push(`title ILIKE $${values.length}`);
  }

  const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

  // Use a window function so we get the total matching row count alongside
  // the page of results in a single round trip to the database.
  const dataQuery = `
    SELECT
      id, title, description, status, priority, due_date, created_at, updated_at,
      COUNT(*) OVER() AS total_count
    FROM tasks
    ${whereClause}
    ORDER BY created_at DESC
    LIMIT $${values.length + 1}
    OFFSET $${values.length + 2}
  `;

  const dataValues = [...values, limit, offset];
  const result = await pool.query(dataQuery, dataValues);

  const total = result.rows.length > 0 ? parseInt(result.rows[0].total_count, 10) : 0;
  const tasks = result.rows.map(({ total_count, ...task }) => task);

  return {
    tasks,
    meta: {
      page,
      limit,
      total,
      totalPages: total === 0 ? 0 : Math.ceil(total / limit),
    },
  };
}

/**
 * Fetch a single task by id. Throws a 404 AppError if not found.
 */
async function getTaskById(id) {
  const result = await pool.query('SELECT * FROM tasks WHERE id = $1', [id]);

  if (result.rows.length === 0) {
    throw new AppError(`Task with id ${id} not found`, 404);
  }

  return result.rows[0];
}

/**
 * Insert a new task. status/priority fall back to their DB defaults
 * (Pending / Medium) if not supplied.
 */
async function createTask({ title, description, status, priority, due_date }) {
  const columns = ['title', 'description'];
  const placeholders = ['$1', '$2'];
  const values = [title, description];

  if (status) {
    values.push(status);
    columns.push('status');
    placeholders.push(`$${values.length}`);
  }

  if (priority) {
    values.push(priority);
    columns.push('priority');
    placeholders.push(`$${values.length}`);
  }

  if (due_date) {
    values.push(due_date);
    columns.push('due_date');
    placeholders.push(`$${values.length}`);
  }

  const insertQuery = `
    INSERT INTO tasks (${columns.join(', ')})
    VALUES (${placeholders.join(', ')})
    RETURNING *
  `;

  const result = await pool.query(insertQuery, values);
  return result.rows[0];
}

/**
 * Full update of an existing task (PUT semantics — all editable fields required
 * except due_date, matching the validators). Throws 404 if the task doesn't exist.
 */
async function updateTask(id, { title, description, status, priority, due_date }) {
  const result = await pool.query(
    `UPDATE tasks
     SET title = $1,
         description = $2,
         status = $3,
         priority = $4,
         due_date = $5
     WHERE id = $6
     RETURNING *`,
    [title, description, status, priority, due_date || null, id]
  );

  if (result.rows.length === 0) {
    throw new AppError(`Task with id ${id} not found`, 404);
  }

  return result.rows[0];
}

/**
 * Delete a task by id. Throws 404 if it doesn't exist.
 */
async function deleteTask(id) {
  const result = await pool.query('DELETE FROM tasks WHERE id = $1 RETURNING id', [id]);

  if (result.rows.length === 0) {
    throw new AppError(`Task with id ${id} not found`, 404);
  }

  return result.rows[0];
}

/**
 * Fetch summary statistics for the dashboard.
 */
async function getDashboardStats() {
  const result = await pool.query(`
    SELECT
      COUNT(*)::int AS "totalTasks",
      COUNT(*) FILTER (WHERE status = 'Pending')::int AS "pendingTasks",
      COUNT(*) FILTER (WHERE status = 'In Progress')::int AS "inProgressTasks",
      COUNT(*) FILTER (WHERE status = 'Completed')::int AS "completedTasks"
    FROM tasks
  `);
  return result.rows[0];
}


/**
 * Bulk delete tasks by their IDs.
 */
async function bulkDeleteTasks(ids) {
  const result = await pool.query(
    'DELETE FROM tasks WHERE id = ANY($1::int[]) RETURNING id',
    [ids]
  );
  return result.rows.map((row) => row.id);
}

module.exports = {
  listTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  getDashboardStats,
  bulkDeleteTasks,
};

