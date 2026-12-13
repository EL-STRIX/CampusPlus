import PropTypes from 'prop-types';

export default function Badge({ status, count = null, className = '' }) {
  const normalized = (status || '').toLowerCase().replace('-', '_');

  const configs = {
    open: {
      label: 'Open',
      styles: 'bg-surface-container text-on-background border-on-background/15',
      dotColor: 'bg-status-open',
    },
    in_progress: {
      label: 'In progress',
      styles: 'bg-amber-50 text-amber-900 border-amber-300/80',
      dotColor: 'bg-amber-600',
    },
    resolved: {
      label: 'Resolved',
      styles: 'bg-emerald-50 text-emerald-900 border-emerald-300/80',
      dotColor: 'bg-status-resolved',
    },
    rejected: {
      label: 'Rejected',
      styles: 'bg-red-50 text-red-900 border-red-300/80',
      dotColor: 'bg-status-rejected',
    },
    needs_review: {
      label: 'Needs review',
      styles: 'bg-primary/10 text-primary border-primary/25',
      dotColor: 'bg-primary',
    },
    possible_duplicate: {
      label: 'Possible duplicate',
      styles: 'bg-primary/10 text-primary border-primary/25',
      dotColor: 'bg-primary',
    },
  };

  const config = configs[normalized] || {
    label: status || 'Unknown',
    styles: 'bg-surface-container text-on-surface-variant border-on-background/15',
    dotColor: 'bg-on-surface-muted',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-headline font-medium border whitespace-nowrap ${config.styles} ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${config.dotColor}`} />
      <span>{config.label}</span>
      {count !== null && count !== undefined && (
        <span className="ml-0.5 px-1.5 rounded bg-on-background/10 text-[11px] font-mono font-medium tabular-nums">
          {count}
        </span>
      )}
    </span>
  );
}

Badge.propTypes = {
  status: PropTypes.string.isRequired,
  count: PropTypes.number,
  className: PropTypes.string,
};
