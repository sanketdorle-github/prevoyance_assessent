import { AlertTriangle, X } from 'lucide-react';

export default function ConfirmDialog({ open, title, message, confirmLabel = 'Delete', onConfirm, onCancel }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 px-4">
      <div className="animate-modal-in w-full max-w-sm rounded-xl bg-surface p-6 shadow-modal">
        <div className="flex items-start justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-danger-soft text-danger">
            <AlertTriangle size={20} />
          </div>
          <button
            onClick={onCancel}
            className="text-ink-faint transition hover:text-ink-soft"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <h3 className="mt-4 font-display text-lg font-semibold text-ink">{title}</h3>
        <p className="mt-1.5 text-sm text-ink-soft">{message}</p>

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="rounded-lg px-4 py-2 text-sm font-medium text-ink-soft transition hover:bg-canvas"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="rounded-lg bg-danger px-4 py-2 text-sm font-medium text-white transition hover:bg-danger-hover"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
