import { Search, X } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { setSearch, setStatus, setPriority, resetFilters } from '../../store/taskFiltersSlice';

const STATUS_OPTIONS = ['Pending', 'In Progress', 'Completed'];
const PRIORITY_OPTIONS = ['Low', 'Medium', 'High'];

export default function FilterBar() {
  const dispatch = useDispatch();
  const { search, status, priority } = useSelector((state) => state.taskFilters);

  const hasActiveFilters = search || status || priority;

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint" />
        <input
          type="text"
          value={search}
          onChange={(e) => dispatch(setSearch(e.target.value))}
          placeholder="Search tasks by title…"
          className="w-full rounded-lg border border-line bg-surface py-2 pl-9 pr-3 text-sm text-ink placeholder:text-ink-faint focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
        />
      </div>

      <select
        value={status}
        onChange={(e) => dispatch(setStatus(e.target.value))}
        className="rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
      >
        <option value="">All statuses</option>
        {STATUS_OPTIONS.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>

      <select
        value={priority}
        onChange={(e) => dispatch(setPriority(e.target.value))}
        className="rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
      >
        <option value="">All priorities</option>
        {PRIORITY_OPTIONS.map((p) => (
          <option key={p} value={p}>
            {p}
          </option>
        ))}
      </select>

      {hasActiveFilters && (
        <button
          onClick={() => dispatch(resetFilters())}
          className="flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-ink-soft transition hover:bg-canvas"
        >
          <X size={14} />
          Clear filters
        </button>
      )}
    </div>
  );
}

