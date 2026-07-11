import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const STATUS_OPTIONS = ['Pending', 'In Progress', 'Completed'];
const PRIORITY_OPTIONS = ['Low', 'Medium', 'High'];

const emptyForm = { title: '', description: '', status: 'Pending', priority: 'Medium', due_date: '' };

function todayISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/**
 * Mirrors the backend's express-validator rules so the user gets instant,
 * friendly feedback — the backend remains the source of truth on submit.
 */
function validate(form) {
  const errors = {};

  const title = form.title.trim();
  if (!title) {
    errors.title = 'Title is required.';
  } else if (title.length < 3 || title.length > 150) {
    errors.title = 'Title must be between 3 and 150 characters.';
  }

  if (!form.description.trim()) {
    errors.description = 'Description is required.';
  }

  if (!STATUS_OPTIONS.includes(form.status)) {
    errors.status = 'Please choose a valid status.';
  }

  if (!PRIORITY_OPTIONS.includes(form.priority)) {
    errors.priority = 'Please choose a valid priority.';
  }

  if (form.due_date && form.due_date < todayISO()) {
    errors.due_date = 'Due date cannot be in the past.';
  }

  return errors;
}

export default function TaskFormModal({ open, mode = 'create', initialTask = null, onClose, onSubmit, submitting }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState(null);

  useEffect(() => {
    if (open) {
      setForm(
        initialTask
          ? {
              title: initialTask.title || '',
              description: initialTask.description || '',
              status: initialTask.status || 'Pending',
              priority: initialTask.priority || 'Medium',
              due_date: initialTask.due_date ? initialTask.due_date.slice(0, 10) : '',
            }
          : emptyForm
      );
      setErrors({});
      setServerError(null);
    }
  }, [open, initialTask]);

  if (!open) return null;

  const handleChange = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((errs) => ({ ...errs, [field]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setServerError(null);
    try {
      await onSubmit({
        title: form.title.trim(),
        description: form.description.trim(),
        status: form.status,
        priority: form.priority,
        due_date: form.due_date || null,
      });
    } catch (err) {
      // Field-level errors from the backend (e.g. a race with another edit)
      if (err.errors) {
        const fieldErrors = {};
        err.errors.forEach((fe) => {
          fieldErrors[fe.field] = fe.message;
        });
        setErrors(fieldErrors);
      } else {
        setServerError(err.message || 'Failed to save task.');
      }
    }
  };

  const inputClass = (field) =>
    `w-full rounded-lg border bg-surface px-3 py-2 text-sm text-ink focus:outline-none focus:ring-2 ${
      errors[field]
        ? 'border-danger focus:border-danger focus:ring-danger/20'
        : 'border-line focus:border-brand focus:ring-brand/20'
    }`;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-ink/40 px-4 py-8 sm:items-center">
      <div className="animate-modal-in w-full max-w-lg rounded-xl bg-surface shadow-modal">
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <h2 className="font-display text-lg font-semibold text-ink">
            {mode === 'edit' ? 'Edit task' : 'Create task'}
          </h2>
          <button onClick={onClose} className="text-ink-faint transition hover:text-ink-soft" aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-6 py-5">
          {serverError && (
            <div className="rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger">{serverError}</div>
          )}

          <div>
            <label className="mb-1 block text-sm font-medium text-ink">Title</label>
            <input
              type="text"
              value={form.title}
              onChange={handleChange('title')}
              placeholder="e.g. Design database schema"
              className={inputClass('title')}
              maxLength={150}
            />
            {errors.title && <p className="mt-1 text-xs text-danger">{errors.title}</p>}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-ink">Description</label>
            <textarea
              value={form.description}
              onChange={handleChange('description')}
              placeholder="What needs to be done?"
              rows={3}
              className={inputClass('description')}
            />
            {errors.description && <p className="mt-1 text-xs text-danger">{errors.description}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-ink">Status</label>
              <select value={form.status} onChange={handleChange('status')} className={inputClass('status')}>
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              {errors.status && <p className="mt-1 text-xs text-danger">{errors.status}</p>}
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-ink">Priority</label>
              <select value={form.priority} onChange={handleChange('priority')} className={inputClass('priority')}>
                {PRIORITY_OPTIONS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
              {errors.priority && <p className="mt-1 text-xs text-danger">{errors.priority}</p>}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-ink">Due date (optional)</label>
            <input
              type="date"
              value={form.due_date}
              onChange={handleChange('due_date')}
              min={todayISO()}
              className={inputClass('due_date')}
            />
            {errors.due_date && <p className="mt-1 text-xs text-danger">{errors.due_date}</p>}
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg px-4 py-2 text-sm font-medium text-ink-soft transition hover:bg-canvas"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? 'Saving…' : mode === 'edit' ? 'Save changes' : 'Create task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
