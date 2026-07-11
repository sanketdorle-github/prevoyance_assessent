# Team Task Management Portal — Backend

Node.js + Express + PostgreSQL REST API for managing project tasks.

## Tech stack
- **Express** — HTTP framework
- **pg** (node-postgres) — PostgreSQL driver, parameterized queries
- **express-validator** — request validation
- **cors**, **dotenv** — CORS support and env config

> Intentionally does **not** use Joi, Helmet, or Morgan — validation is handled
> entirely by express-validator, and a minimal one-line request logger replaces Morgan.

## Folder structure
```
backend/
├── src/
│   ├── config/db.js           # PostgreSQL connection pool
│   ├── controllers/           # req/res handlers (thin)
│   ├── services/               # SQL queries + business logic
│   ├── routes/                 # Express routers
│   ├── middlewares/
│   │   ├── validate.js         # runs express-validator chains
│   │   ├── errorHandler.js     # centralized error responses + 404 handler
│   │   └── asyncHandler.js     # wraps async controllers
│   ├── validators/             # express-validator rule sets
│   ├── utils/
│   │   ├── apiResponse.js      # consistent success/error response shape
│   │   └── AppError.js         # operational error class
│   └── app.js                  # Express app setup
├── db/schema.sql               # table definition + seed data
├── server.js                   # entry point
└── .env.example
```

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment**
   ```bash
   cp .env.example .env
   # edit .env with your PostgreSQL credentials
   ```

3. **Create the database and schema**
   ```bash
   createdb task_management
   psql -d task_management -f db/schema.sql
   ```

4. **Run the server**
   ```bash
   npm run dev     # with nodemon
   # or
   npm start
   ```

   Server starts on `http://localhost:5000` by default. Check health at
   `GET /api/health`.

## API Reference

All responses follow this shape:
```json
{ "success": true, "message": "...", "data": ..., "meta": { ... } }
{ "success": false, "message": "...", "errors": [ { "field": "title", "message": "..." } ] }
```

### GET /api/tasks
Query params (all optional):
| Param | Type | Notes |
|---|---|---|
| page | int | default 1 |
| limit | int | default 10, max 100 |
| status | string | `Pending` \| `In Progress` \| `Completed` |
| priority | string | `Low` \| `Medium` \| `High` |
| search | string | matches task title (case-insensitive, partial) |

Example: `GET /api/tasks?page=1&limit=10&status=Pending&priority=High&search=design`

Response includes `meta: { page, limit, total, totalPages }`. Results are always
sorted by `created_at DESC` (latest first).

### GET /api/tasks/:id
Returns a single task, or `404` if it doesn't exist.

### POST /api/tasks
Body:
```json
{
  "title": "Design database schema",
  "description": "Create tables for the tasks module",
  "status": "Pending",
  "priority": "High",
  "due_date": "2026-08-01"
}
```
`status`, `priority`, `due_date` are optional (default to `Pending`, `Medium`, `NULL`).
Returns `201` with the created task.

### PUT /api/tasks/:id
Body requires `title`, `description`, `status`, `priority`; `due_date` optional.
Returns `200` with the updated task, or `404` if the task doesn't exist.

### DELETE /api/tasks/:id
Returns `200` with the deleted task's id, or `404` if it doesn't exist.

## Validation rules
- `title`: required, 3–150 characters
- `description`: required
- `status`: one of `Pending`, `In Progress`, `Completed`
- `priority`: one of `Low`, `Medium`, `High`
- `due_date`: optional; if provided, must be a valid ISO date and cannot be in the past

## Security notes
- All SQL queries use parameterized placeholders (`$1, $2, ...`) — no string
  concatenation, so the API is not vulnerable to SQL injection.
- Unexpected errors are logged server-side but never leak internals (stack
  traces, raw SQL, etc.) to API consumers.
