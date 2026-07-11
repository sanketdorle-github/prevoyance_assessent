import { Loader2 } from 'lucide-react';

export default function Loader({ label = 'Loading tasks…' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-ink-soft">
      <Loader2 className="animate-spin text-brand" size={28} strokeWidth={2} />
      <p className="text-sm">{label}</p>
    </div>
  );
}
