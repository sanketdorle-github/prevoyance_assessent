export const PRIORITY_STYLES = {
  Low: { bg: 'bg-low-soft', text: 'text-low', rail: 'bg-low' },
  Medium: { bg: 'bg-warning-soft', text: 'text-warning', rail: 'bg-warning' },
  High: { bg: 'bg-danger-soft', text: 'text-danger', rail: 'bg-danger' },
};

export default function PriorityBadge({ priority }) {
  const style = PRIORITY_STYLES[priority] || PRIORITY_STYLES.Medium;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${style.bg} ${style.text}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${style.rail}`} />
      {priority}
    </span>
  );
}
