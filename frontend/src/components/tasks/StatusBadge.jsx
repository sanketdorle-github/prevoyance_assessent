import { Check, Circle, Clock } from 'lucide-react';

const STATUS_STYLES = {
  Pending: { bg: 'bg-low-soft', text: 'text-low', Icon: Circle },
  'In Progress': { bg: 'bg-brand-soft', text: 'text-brand', Icon: Clock },
  Completed: { bg: 'bg-success-soft', text: 'text-success', Icon: Check },
};

export default function StatusBadge({ status }) {
  const style = STATUS_STYLES[status] || STATUS_STYLES.Pending;
  const { bg, text, Icon } = style;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${bg} ${text}`}
    >
      <Icon size={12} strokeWidth={2.5} />
      {status}
    </span>
  );
}
