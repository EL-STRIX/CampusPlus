import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  CheckCircle2,
  Copy,
  Check,
  Search,
  Plus,
  Home,
  Layers,
  AlertCircle,
} from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';

const CONFIRMATION_STAGES = [
  { step: '01', label: 'Logged', sub: 'Queued now', active: true },
  { step: '02', label: 'Technician', sub: 'Awaiting dispatch', active: false },
  { step: '03', label: 'Resolved', sub: 'Verified fixed', active: false },
];

export default function ConfirmationPage() {
  const location = useLocation();
  const reportData = location.state || {};
  const { reportId, isNewReport, reportCount } = reportData;
  const [copied, setCopied] = useState(false);

  const handleCopyId = async () => {
    if (!reportId) return;
    try {
      await navigator.clipboard.writeText(reportId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored cleanly in restricted contexts
    }
  };

  if (!reportId) {
    return (
      <div className="flex-grow flex items-center justify-center py-16 px-gutter">
        <Card className="max-w-lg w-full" padding="lg">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-primary/10 text-primary text-xs font-medium mb-4">
            <AlertCircle className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>No active receipt</span>
          </div>
          <h1 className="text-2xl font-headline font-semibold text-on-background tracking-tight mb-2">
            No recent submission found
          </h1>
          <p className="text-sm text-on-surface-variant leading-relaxed mb-7">
            Submit a new fault report or enter an existing Ticket ID to check current repair progress.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              to="/report"
              variant="primary"
              size="md"
              icon={<Plus className="w-4 h-4" strokeWidth={1.75} />}
            >
              Report an issue
            </Button>
            <Button
              to="/track"
              variant="outline"
              size="md"
              icon={<Search className="w-4 h-4" strokeWidth={1.75} />}
            >
              Track a report
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex-grow py-12 sm:py-16 px-gutter">
      <div className="max-w-2xl mx-auto animate-fadeIn">
        <Card padding="none" className="overflow-hidden">
          {/* Top Confirmation Header */}
          <div className="p-6 sm:p-8 border-b border-on-background/10">
            <div className="flex items-center justify-between gap-3 mb-4">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-status-resolved text-xs font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                <span>{isNewReport === false ? 'Linked to active ticket' : 'Submitted'}</span>
              </span>
              <span className="font-mono text-xs text-on-surface-muted hidden sm:inline">
                Zero-login intake
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-headline font-semibold text-on-background tracking-tight mb-2">
              {isNewReport === false ? 'Report linked to active ticket' : 'Fault report submitted'}
            </h1>
            <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-xl">
              {isNewReport === false
                ? 'Another student already reported this equipment. Your report is attached so facilities staff see the combined demand.'
                : 'Your maintenance request is logged with the campus technician desk. Keep your Ticket ID to follow repair progress.'}
            </p>
          </div>

          {/* Single-Line Ticket ID Band */}
          <div className="px-6 py-5 sm:px-8 bg-surface-container-low/70 border-b border-on-background/10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="text-xs font-medium text-on-surface-muted block mb-1">
                  Ticket ID
                </span>
                <code className="block font-mono text-sm sm:text-base font-semibold text-on-background tabular-nums tracking-tight select-all break-all sm:break-normal">
                  {reportId}
                </code>
              </div>

              <button
                type="button"
                onClick={handleCopyId}
                className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-medium border border-on-background/15 bg-surface-container-lowest text-on-background hover:bg-surface-container transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-status-resolved shrink-0" strokeWidth={2} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-on-surface-variant shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>Copy ID</span>
                  </>
                )}
              </button>
            </div>

            {typeof reportCount === 'number' && reportCount > 1 && (
              <div className="mt-4 pt-3.5 border-t border-on-background/10 flex items-center gap-2 text-xs font-medium text-primary">
                <Layers className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span className="tabular-nums">
                  {reportCount} reports logged for this fault — priority elevated
                </span>
              </div>
            )}
          </div>

          {/* Compact 3-Stage Queue Strip */}
          <div className="px-6 py-5 sm:px-8 border-b border-on-background/10">
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              {CONFIRMATION_STAGES.map((stage) => (
                <div key={stage.step} className="flex flex-col gap-1.5">
                  <div
                    className={`h-1 rounded-full ${
                      stage.active ? 'bg-primary' : 'bg-surface-container-high'
                    }`}
                  />
                  <div className="flex items-baseline gap-1.5 mt-0.5">
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        stage.active ? 'text-primary font-medium' : 'text-on-surface-muted'
                      }`}
                    >
                      {stage.step}
                    </span>
                    <span
                      className={`text-xs font-headline font-semibold ${
                        stage.active ? 'text-on-background' : 'text-on-surface-muted'
                      }`}
                    >
                      {stage.label}
                    </span>
                  </div>
                  <span className="text-[11px] text-on-surface-muted hidden sm:block">
                    {stage.sub}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Action Row */}
          <div className="px-6 py-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                to={`/track?id=${encodeURIComponent(reportId)}`}
                variant="primary"
                size="md"
                icon={<Search className="w-4 h-4" strokeWidth={1.75} />}
              >
                Track status
              </Button>
              <Button
                to="/report"
                variant="outline"
                size="md"
                icon={<Plus className="w-4 h-4" strokeWidth={1.75} />}
              >
                Report another issue
              </Button>
            </div>

            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-on-surface-variant hover:text-on-background transition-colors whitespace-nowrap"
            >
              <Home className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>Return home</span>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
