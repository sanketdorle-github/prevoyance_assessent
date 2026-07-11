-- Team Task Management Portal - Database Schema


CREATE TABLE IF NOT EXISTS tasks (
    id SERIAL PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'Pending'
        CHECK (status IN ('Pending', 'In Progress', 'Completed')),
    priority VARCHAR(20) NOT NULL DEFAULT 'Medium'
        CHECK (priority IN ('Low', 'Medium', 'High')),
    due_date DATE,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks (status);
CREATE INDEX IF NOT EXISTS idx_tasks_priority ON tasks (priority);
CREATE INDEX IF NOT EXISTS idx_tasks_created_at ON tasks (created_at DESC);

-- O
-- Auto-update the updated_at column on every row update
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_tasks_updated_at ON tasks;
CREATE TRIGGER trg_tasks_updated_at
    BEFORE UPDATE ON tasks
    FOR EACH ROW
    EXECUTE FUNCTION set_updated_at();

-- Sample seed data (optional)
INSERT INTO tasks (title, description, status, priority, due_date)
VALUES
    ('Set up project repository', 'Initialize git repo and folder structure', 'Completed', 'High', '2026-06-01'),
    ('Design database schema', 'Create tables for tasks module', 'Completed', 'High', '2026-06-05'),
    ('Build REST APIs', 'Implement CRUD endpoints for tasks', 'In Progress', 'High', '2026-07-20'),
    ('Build frontend UI', 'React components for task list and forms', 'Pending', 'Medium', '2026-07-25'),
    ('Write documentation', 'Document API usage and setup steps', 'Pending', 'Low', '2026-08-01')
ON CONFLICT DO NOTHING;
