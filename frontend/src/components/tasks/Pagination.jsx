import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { setPage } from '../../store/taskFiltersSlice';

export default function Pagination({ meta }) {
  const dispatch = useDispatch();
  const page = useSelector((state) => state.taskFilters.page);
  const { totalPages, total } = meta;

  if (totalPages <= 1) return null;

  const goTo = (p) => {
    if (p >= 1 && p <= totalPages) dispatch(setPage(p));
  };


  // Show a small window of page numbers around the current page.
  const pages = [];
  const windowSize = 2;
  for (let p = Math.max(1, page - windowSize); p <= Math.min(totalPages, page + windowSize); p++) {
    pages.push(p);
  }

  return (
    <div className="flex flex-col items-center justify-between gap-3 border-t border-line pt-4 sm:flex-row">
      <p className="text-xs text-ink-faint">
        Page {page} of {totalPages} · {total} task{total === 1 ? '' : 's'} total
      </p>

      <div className="flex items-center gap-1">
        <button
          onClick={() => goTo(page - 1)}
          disabled={page === 1}
          className="flex h-8 w-8 items-center justify-center rounded-md text-ink-soft transition hover:bg-canvas disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Previous page"
        >
          <ChevronLeft size={16} />
        </button>

        {pages[0] > 1 && <span className="px-1 text-ink-faint">…</span>}

        {pages.map((p) => (
          <button
            key={p}
            onClick={() => goTo(p)}
            className={`flex h-8 w-8 items-center justify-center rounded-md text-sm font-medium transition ${
              p === page ? 'bg-brand text-white' : 'text-ink-soft hover:bg-canvas'
            }`}
          >
            {p}
          </button>
        ))}

        {pages[pages.length - 1] < totalPages && <span className="px-1 text-ink-faint">…</span>}

        <button
          onClick={() => goTo(page + 1)}
          disabled={page === totalPages}
          className="flex h-8 w-8 items-center justify-center rounded-md text-ink-soft transition hover:bg-canvas disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Next page"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
