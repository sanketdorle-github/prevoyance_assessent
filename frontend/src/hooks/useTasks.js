import { useState, useEffect, useCallback } from 'react';
import { useSelector } from 'react-redux';
import { taskApi } from '../api/taskApi';
import { useDebounce } from './useDebounce';

/**
 * Fetches the task list whenever filters/pagination change, exposing
 * loading/error state and a manual refetch (used after create/update/delete).
 */
export function useTasks() {
  const { search, status, priority, page, limit } = useSelector((state) => state.taskFilters);

  const debouncedSearch = useDebounce(search, 400);

  const [tasks, setTasks] = useState([]);
  const [meta, setMeta] = useState({ page: 1, limit, total: 0, totalPages: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshIndex, setRefreshIndex] = useState(0);

  const refetch = useCallback(() => setRefreshIndex((i) => i + 1), []);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const { data, meta: responseMeta } = await taskApi.list({
          page,
          limit,
          status: status || undefined,
          priority: priority || undefined,
          search: debouncedSearch || undefined,
        });
        if (!cancelled) {
          setTasks(data);
          setMeta(responseMeta);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Failed to load tasks.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [page, limit, status, priority, debouncedSearch, refreshIndex]);

  return { tasks, meta, loading, error, refetch };
}
