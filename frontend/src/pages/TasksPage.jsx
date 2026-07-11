import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useTasks } from '../hooks/useTasks';
import { taskApi } from '../api/taskApi';
import FilterBar from '../components/tasks/FilterBar';
import TaskTable from '../components/tasks/TaskTable';
import Pagination from '../components/tasks/Pagination';
import TaskFormModal from '../components/tasks/TaskFormModal';
import ConfirmDialog from '../components/tasks/ConfirmDialog';
import Loader from '../components/ui/Loader';
import ErrorBanner from '../components/ui/ErrorBanner';

export default function TasksPage() {
  const { tasks, meta, loading, error, refetch } = useTasks();

  const [selectedIds, setSelectedIds] = useState([]);
  const [formOpen, setFormOpen] = useState(false);
  const [formMode, setFormMode] = useState('create');
  const [activeTask, setActiveTask] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const openCreateForm = () => {
    setFormMode('create');
    setActiveTask(null);
    setFormOpen(true);
  };

  const openEditForm = (task) => {
    setFormMode('edit');
    setActiveTask(task);
    setFormOpen(true);
  };

  const handleToggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleToggleSelectAll = () => {
    const visibleIds = tasks.map((t) => t.id);
    const allVisibleSelected = visibleIds.every((id) => selectedIds.includes(id));
    if (allVisibleSelected) {
      setSelectedIds((prev) => prev.filter((id) => !visibleIds.includes(id)));
    } else {
      setSelectedIds((prev) => {
        const next = [...prev];
        visibleIds.forEach((id) => {
          if (!next.includes(id)) {
            next.push(id);
          }
        });
        return next;
      });
    }
  };

  const handleSubmit = async (payload) => {
    setSubmitting(true);
    try {
      if (formMode === 'edit') {
        await taskApi.update(activeTask.id, payload);
      } else {
        await taskApi.create(payload);
      }
      setFormOpen(false);
      refetch();
    } finally {
      setSubmitting(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await taskApi.remove(deleteTarget.id);
      setSelectedIds((prev) => prev.filter((id) => id !== deleteTarget.id));
      setDeleteTarget(null);
      refetch();
    } catch (err) {
      setDeleteTarget(null);
      window.alert(err.message || 'Failed to delete task.');
    } finally {
      setDeleting(false);
    }
  };

  const confirmBulkDelete = async () => {
    setDeleting(true);
    try {
      await taskApi.bulkDelete(selectedIds);
      setSelectedIds([]);
      setDeleteTarget(null);
      refetch();
    } catch (err) {
      setDeleteTarget(null);
      window.alert(err.message || 'Failed to delete selected tasks.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-ink">Tasks</h1>
          <p className="mt-1 text-sm text-ink-faint">Track and manage your team's work in one place.</p>
        </div>
        <div className="flex items-center gap-2">
          {selectedIds.length > 0 && (
            <button
              onClick={() => setDeleteTarget({ isBulk: true })}
              className="flex items-center justify-center gap-1.5 rounded-lg bg-danger-soft text-danger hover:bg-danger/10 px-4 py-2.5 text-sm font-medium transition"
            >
              <Trash2 size={16} />
              Delete Selected ({selectedIds.length})
            </button>
          )}
          <button
            onClick={openCreateForm}
            className="flex items-center justify-center gap-1.5 rounded-lg bg-brand px-4 py-2.5 text-sm font-medium text-white transition hover:bg-brand-hover"
          >
            <Plus size={16} />
            New task
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-line bg-surface p-4 shadow-card sm:p-6">
        <div className="mb-5">
          <FilterBar />
        </div>

        {loading && <Loader />}

        {!loading && error && <ErrorBanner message={error} onRetry={refetch} />}

        {!loading && !error && (
          <>
            <TaskTable
              tasks={tasks}
              onEdit={openEditForm}
              onDelete={setDeleteTarget}
              selectedIds={selectedIds}
              onToggleSelect={handleToggleSelect}
              onToggleSelectAll={handleToggleSelectAll}
            />
            <div className="mt-4">
              <Pagination meta={meta} />
            </div>
          </>
        )}
      </div>

      <TaskFormModal
        open={formOpen}
        mode={formMode}
        initialTask={activeTask}
        onClose={() => setFormOpen(false)}
        onSubmit={handleSubmit}
        submitting={submitting}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        title={deleteTarget?.isBulk ? 'Delete selected tasks?' : 'Delete this task?'}
        message={
          deleteTarget?.isBulk
            ? `Are you sure you want to permanently delete the ${selectedIds.length} selected task${
                selectedIds.length === 1 ? '' : 's'
              }? This cannot be undone.`
            : deleteTarget
            ? `"${deleteTarget.title}" will be permanently removed. This can't be undone.`
            : ''
        }
        onConfirm={deleteTarget?.isBulk ? confirmBulkDelete : confirmDelete}
        onCancel={() => setDeleteTarget(null)}
        confirmLabel={deleting ? 'Deleting…' : 'Delete'}
      />
    </div>
  );
}

