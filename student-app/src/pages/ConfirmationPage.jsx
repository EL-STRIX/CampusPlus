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
        <Card className="max-w-md w-full text-center" padding="lg">
          <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-5">
            <AlertCircle className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <h1 className="text-2xl font-headline font-semibold text-on-background tracking-tight mb-2">
            No recent submission found
          </h1>
          <p className="text-sm text-on-surface-variant leading-relaxed mb-7">
            Submit a new fault report or enter an existing Ticket ID to check current repair status.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button to="/report" variant="primary" size="md">
              Report an issue
            </Button>
            <Button to="/track" variant="outline" size="md">
              Track a report
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex-grow py-12 sm:py-16 px-gutter">
      <div className="max-w-xl mx-auto animate-fadeIn">
        <Card padding="lg" className="text-center">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 text-status-resolved flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
          </div>

          <h1 className="text-2xl sm:text-3xl font-headline font-semibold text-on-background tracking-tight mb-2">
            {isNewReport === false ? 'Report linked to active ticket' : 'Fault report submitted'}
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant max-w-md mx-auto leading-relaxed mb-8">
            {isNewReport === false
              ? 'Another student already logged this equipment issue. Your report has been attached so technicians see the demand.'
              : 'Your maintenance request is logged with the campus technician desk. Keep your Ticket ID to follow repair progress.'}
          </p>

          <div className="bg-surface-container-low border border-on-background/10 rounded-xl p-5 sm:p-6 mb-6">
            <p className="text-xs font-medium text-on-surface-muted mb-2">
              Ticket ID
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <span className="text-2xl sm:text-3xl font-mono font-semibold text-on-background tabular-nums tracking-tight select-all">
                {reportId}
              </span>
              <button
                type="button"
                onClick={handleCopyId}
                className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium border border-on-background/15 bg-surface-container-lowest text-on-background hover:bg-surface-container transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-status-resolved" strokeWidth={2} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-on-surface-variant" strokeWidth={1.75} aria-hidden="true" />
                    <span>Copy ID</span>
                  </>
                )}
              </button>
            </div>

            {typeof reportCount === 'number' && reportCount > 1 && (
              <div className="mt-4 pt-4 border-t border-on-background/10 inline-flex items-center gap-2 text-xs font-medium text-primary">
                <Layers className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span className="tabular-nums">
                  {reportCount} reports logged for this fault — priority elevated
                </span>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              to={`/track?id=${encodeURIComponent(reportId)}`}
              variant="primary"
              size="lg"
              icon={<Search className="w-4 h-4" strokeWidth={1.75} />}
            >
              Track status
            </Button>
            <Button
              to="/report"
              variant="outline"
              size="lg"
              icon={<Plus className="w-4 h-4" strokeWidth={1.75} />}
            >
              Report another issue
            </Button>
          </div>

          <div className="mt-6 pt-5 border-t border-on-background/10">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-on-surface-variant hover:text-on-background transition-colors"
            >
              <Home className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              Return home
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
