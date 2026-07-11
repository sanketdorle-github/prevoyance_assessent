import { AlertTriangle, RotateCw } from 'lucide-react';

export default function ErrorBanner({ message, onRetry }) {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-danger/20 bg-danger-soft px-4 py-3 text-sm text-danger">
      <AlertTriangle size={18} className="mt-0.5 shrink-0" />
      <div className="flex-1">
        <p className="font-medium">Something went wrong</p>
        <p className="mt-0.5 text-danger/90">{message}</p>
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="flex shrink-0 items-center gap-1.5 rounded-md border border-danger/30 px-2.5 py-1.5 text-xs font-medium text-danger transition hover:bg-danger/10"
        >
          <RotateCw size={12} />
          Retry
        </button>
      )}
    </div>
  );
}
