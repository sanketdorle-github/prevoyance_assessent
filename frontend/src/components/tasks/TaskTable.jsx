import { Pencil, Trash2, Calendar } from 'lucide-react';
import StatusBadge from './StatusBadge';
import PriorityBadge, { PRIORITY_STYLES } from './PriorityBadge';

function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function TaskTable({ tasks, onEdit, onDelete, selectedIds = [], onToggleSelect, onToggleSelectAll }) {
  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 py-16 text-center">
        <p className="font-display text-base font-medium text-ink">No tasks match these filters</p>
        <p className="text-sm text-ink-faint">Try adjusting your search or filters, or create a new task.</p>
      </div>
    );
  }

  const allVisibleSelected = tasks.length > 0 && tasks.every((t) => selectedIds.includes(t.id));

  return (
    <>
      {/* Desktop table */}
      <div className="hidden overflow-hidden rounded-xl border border-line sm:block">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-line bg-canvas text-xs uppercase tracking-wide text-ink-faint">
              <th className="py-3 pl-4 w-10">
                <input
                  type="checkbox"
                  checked={allVisibleSelected}
                  onChange={onToggleSelectAll}
                  className="rounded border-line bg-surface text-brand focus:ring-brand focus:ring-2 focus:ring-offset-0 h-4 w-4 cursor-pointer"
                />
              </th>
              <th className="py-3 pl-2">Task</th>
              <th className="py-3">Status</th>
              <th className="py-3">Priority</th>
              <th className="py-3">Due date</th>
              <th className="py-3 pr-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => {
              const rail = (PRIORITY_STYLES[task.priority] || PRIORITY_STYLES.Medium).rail;
              const isCompleted = task.status === 'Completed';
              const isSelected = selectedIds.includes(task.id);
              return (
                <tr key={task.id} className={`border-b border-line last:border-0 hover:bg-canvas/60 ${isSelected ? 'bg-canvas/40' : ''}`}>
                  <td className="py-3 pl-4 w-10">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => onToggleSelect(task.id)}
                      className="rounded border-line bg-surface text-brand focus:ring-brand focus:ring-2 focus:ring-offset-0 h-4 w-4 cursor-pointer"
                    />
                  </td>
                  <td className="py-3 pl-2">
                    <div className="flex items-start gap-3">
                      <span className={`mt-1 h-full min-h-[2rem] w-1 shrink-0 rounded-full ${rail}`} />
                      <div>
                        <p className={`font-medium text-ink ${isCompleted ? 'text-ink-faint line-through' : ''}`}>
                          {task.title}
                        </p>
                        <p className="mt-0.5 line-clamp-1 max-w-md text-xs text-ink-faint">{task.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3">
                    <StatusBadge status={task.status} />
                  </td>
                  <td className="py-3">
                    <PriorityBadge priority={task.priority} />
                  </td>
                  <td className="py-3">
                    <span className="flex items-center gap-1.5 font-mono-data text-xs text-ink-soft">
                      <Calendar size={12} className="text-ink-faint" />
                      {formatDate(task.due_date)}
                    </span>
                  </td>
                  <td className="py-3 pr-4">
                    <div className="flex justify-end gap-1">
                      <button
                        onClick={() => onEdit(task)}
                        className="rounded-md p-2 text-ink-faint transition hover:bg-brand-soft hover:text-brand"
                        aria-label={`Edit ${task.title}`}
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        onClick={() => onDelete(task)}
                        className="rounded-md p-2 text-ink-faint transition hover:bg-danger-soft hover:text-danger"
                        aria-label={`Delete ${task.title}`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="flex flex-col gap-3 sm:hidden">
        {tasks.map((task) => {
          const rail = (PRIORITY_STYLES[task.priority] || PRIORITY_STYLES.Medium).rail;
          const isCompleted = task.status === 'Completed';
          const isSelected = selectedIds.includes(task.id);
          return (
            <div key={task.id} className={`flex gap-3 rounded-xl border border-line bg-surface p-4 shadow-card ${isSelected ? 'border-brand bg-brand-soft/10' : ''}`}>
              <div className="flex items-center shrink-0">
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => onToggleSelect(task.id)}
                  className="rounded border-line bg-surface text-brand focus:ring-brand focus:ring-2 focus:ring-offset-0 h-4 w-4 cursor-pointer"
                />
              </div>
              <span className={`w-1 shrink-0 rounded-full ${rail}`} />
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2">
                  <p className={`font-medium text-ink ${isCompleted ? 'text-ink-faint line-through' : ''}`}>
                    {task.title}
                  </p>
                  <div className="flex shrink-0 gap-1">
                    <button
                      onClick={() => onEdit(task)}
                      className="rounded-md p-1.5 text-ink-faint transition hover:bg-brand-soft hover:text-brand"
                      aria-label={`Edit ${task.title}`}
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() => onDelete(task)}
                      className="rounded-md p-1.5 text-ink-faint transition hover:bg-danger-soft hover:text-danger"
                      aria-label={`Delete ${task.title}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                <p className="mt-1 line-clamp-2 text-xs text-ink-faint">{task.description}</p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <StatusBadge status={task.status} />
                  <PriorityBadge priority={task.priority} />
                  <span className="flex items-center gap-1 font-mono-data text-xs text-ink-soft">
                    <Calendar size={12} className="text-ink-faint" />
                    {formatDate(task.due_date)}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

