import { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useParams, Link } from 'react-router-dom';
import {
  Search,
  X,
  Copy,
  Check,
  AlertTriangle,
  Layers,
  Link2,
  Wrench,
  CheckCircle2,
  Clock,
  Image as ImageIcon,
  Maximize2,
  ClipboardList,
  Plus,
  XCircle,
  ArrowRight,
} from 'lucide-react';
import { trackReport } from '../api/reports';
import Button from '../components/Button';
import Card from '../components/Card';

const TRACKING_OUTCOMES = [
  {
    icon: Clock,
    iconColor: 'text-on-surface-variant',
    title: 'Open',
    meta: 'Queued for dispatch',
    delayClass: 'diagram-trace-delay-1',
  },
  {
    icon: Wrench,
    iconColor: 'text-status-in-progress',
    title: 'In progress',
    meta: 'Technician servicing',
    delayClass: 'diagram-trace-delay-2',
  },
  {
    icon: CheckCircle2,
    iconColor: 'text-status-resolved',
    title: 'Resolved',
    meta: 'Verified operational',
    delayClass: 'diagram-trace-delay-3',
  },
];

function TrackingFlowDiagram() {
  return (
    <Card className="max-w-3xl mx-auto w-full overflow-hidden animate-fadeIn" padding="none">
      {/* Header Strip */}
      <div className="px-6 py-4 border-b border-on-background/10 flex items-center justify-between gap-2">
        <span className="text-xs font-headline font-semibold text-on-background">
          How ticket tracking works
        </span>
        <span className="font-mono text-xs text-on-surface-muted tabular-nums">
          Live UUID lookup
        </span>
      </div>

      {/* Desktop / Tablet Node & Elbow Flow Diagram */}
      <div className="px-6 py-6 sm:px-7 hidden md:grid md:grid-cols-[136px_28px_124px_44px_1fr] items-center">
        {/* Input Node */}
        <div className="rounded-xl border border-on-background/10 bg-surface-container-low p-3 text-left">
          <div className="w-8 h-8 rounded-lg bg-surface-container-lowest border border-on-background/10 flex items-center justify-center text-on-background mb-2">
            <Search className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <div className="text-xs font-headline font-semibold text-on-background leading-tight">
            Ticket ID
          </div>
          <div className="text-[11px] text-on-surface-muted mt-0.5 leading-tight">
            Issued on submit
          </div>
        </div>

        {/* Connector 1 -> Core */}
        <svg viewBox="0 0 32 24" className="w-full h-6 overflow-visible" preserveAspectRatio="none" aria-hidden="true">
          <line x1="0" y1="12" x2="32" y2="12" stroke="rgba(20,25,26,0.14)" strokeWidth="1.5" />
          <line
            x1="0"
            y1="12"
            x2="32"
            y2="12"
            stroke="#004349"
            strokeWidth="2"
            strokeLinecap="round"
            className="diagram-trace"
          />
        </svg>

        {/* Core Lookup Node */}
        <div className="rounded-xl bg-primary text-on-primary p-3 text-center shadow-subtle">
          <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center mx-auto mb-2">
            <ClipboardList className="w-4 h-4 text-white" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <div className="text-xs font-headline font-semibold leading-tight">
            CampusPlus
          </div>
          <div className="font-mono text-[11px] text-white/75 mt-0.5 leading-tight">
            Live lookup
          </div>
        </div>

        {/* Connector Core -> 3 Repair Stages */}
        <svg viewBox="0 0 48 192" className="w-full h-[192px] overflow-visible" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M 0 96 H 18 Q 24 96 24 90 V 34 Q 24 28 30 28 H 48"
            fill="none"
            stroke="rgba(20,25,26,0.14)"
            strokeWidth="1.5"
          />
          <path
            d="M 0 96 H 18 Q 24 96 24 90 V 34 Q 24 28 30 28 H 48"
            fill="none"
            stroke="#004349"
            strokeWidth="2"
            strokeLinecap="round"
            className="diagram-trace diagram-trace-delay-1"
          />

          <line x1="0" y1="96" x2="48" y2="96" stroke="rgba(20,25,26,0.14)" strokeWidth="1.5" />
          <line
            x1="0"
            y1="96"
            x2="48"
            y2="96"
            stroke="#004349"
            strokeWidth="2"
            strokeLinecap="round"
            className="diagram-trace diagram-trace-delay-2"
          />

          <path
            d="M 0 96 H 18 Q 24 96 24 102 V 158 Q 24 164 30 164 H 48"
            fill="none"
            stroke="rgba(20,25,26,0.14)"
            strokeWidth="1.5"
          />
          <path
            d="M 0 96 H 18 Q 24 96 24 102 V 158 Q 24 164 30 164 H 48"
            fill="none"
            stroke="#004349"
            strokeWidth="2"
            strokeLinecap="round"
            className="diagram-trace diagram-trace-delay-3"
          />
        </svg>

        {/* 3 Status Stages */}
        <div className="flex flex-col gap-3">
          {TRACKING_OUTCOMES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="h-[56px] rounded-xl border border-on-background/10 bg-surface-container-low px-3.5 flex items-center gap-3"
              >
                <div className={`w-7 h-7 rounded-md bg-surface-container-lowest border border-on-background/10 flex items-center justify-center shrink-0 ${item.iconColor}`}>
                  <Icon className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-headline font-semibold text-on-background truncate leading-tight">
                    {item.title}
                  </div>
                  <div className="text-[11px] text-on-surface-muted truncate mt-0.5 leading-tight">
                    {item.meta}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Compact Mobile Flow */}
      <div className="p-5 flex flex-col gap-2.5 md:hidden">
        <div className="rounded-xl border border-on-background/10 bg-surface-container-low p-3 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-surface-container-lowest border border-on-background/10 flex items-center justify-center text-on-background shrink-0">
            <Search className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <div>
            <div className="text-xs font-headline font-semibold text-on-background">Ticket ID</div>
            <div className="text-[11px] text-on-surface-muted">Issued on submission</div>
          </div>
        </div>

        <div className="h-3 w-px bg-on-background/20 ml-7" aria-hidden="true" />

        <div className="rounded-xl bg-primary text-on-primary p-3 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
            <ClipboardList className="w-4 h-4 text-white" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <div>
            <div className="text-xs font-headline font-semibold">CampusPlus lookup</div>
            <div className="font-mono text-[11px] text-white/75">Live technician status</div>
          </div>
        </div>

        <div className="h-3 w-px bg-on-background/20 ml-7" aria-hidden="true" />

        <div className="grid grid-cols-1 gap-2">
          {TRACKING_OUTCOMES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl border border-on-background/10 bg-surface-container-low p-2.5 flex items-center gap-2.5"
              >
                <div className={`w-7 h-7 rounded-md bg-surface-container-lowest border border-on-background/10 flex items-center justify-center shrink-0 ${item.iconColor}`}>
                  <Icon className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-headline font-semibold text-on-background leading-tight">
                    {item.title}
                  </div>
                  <div className="text-[11px] text-on-surface-muted leading-tight">{item.meta}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Helper Strip */}
      <div className="px-6 py-3.5 bg-surface-container-low/70 border-t border-on-background/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-on-surface-variant">
        <span>Your Ticket ID is shown on the confirmation page right after submitting.</span>
        <Link
          to="/report"
          className="inline-flex items-center gap-1 font-medium text-primary hover:underline whitespace-nowrap"
        >
          <span>Report a fault</span>
          <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
        </Link>
      </div>
    </Card>
  );
}

export default function TrackReportPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { id: routeId } = useParams();

  const queryId = searchParams.get('id') || routeId || '';

  const [ticketInput, setTicketInput] = useState(queryId);
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);
  const [previewPhoto, setPreviewPhoto] = useState(false);

  const apiBase = import.meta.env.VITE_API_BASE_URL
    ? import.meta.env.VITE_API_BASE_URL.replace('/api/v1', '')
    : 'http://localhost:5000';

  const getFullImageUrl = (url) => {
    if (!url) return '';
    if (url.startsWith('http://') || url.startsWith('https://')) return url;
    return `${apiBase}${url}`;
  };

  // Fetch report data
  const handleFetchReport = useCallback(async (ticketId) => {
    if (!ticketId || !ticketId.trim()) return;

    const cleanId = ticketId
      .trim()
      .replace(/^(ticket\s*id|report\s*id|id)\s*[:#-]?\s*/i, '')
      .replace(/^["'`#]+|["'`]+$/g, '')
      .trim();

    if (!cleanId) return;

    setLoading(true);
    setError(null);

    try {
      const data = await trackReport(cleanId);
      setReport(data);
    } catch (err) {
      setReport(null);
      setError(
        err.message ||
          `No maintenance report matches Ticket ID "${cleanId}". Check the ID and try again.`
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // Sync with URL param
  useEffect(() => {
    if (queryId) {
      setTicketInput(queryId);
      handleFetchReport(queryId);
    }
  }, [queryId, handleFetchReport]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const clean = ticketInput.trim();
    if (!clean) return;

    setSearchParams({ id: clean });
    handleFetchReport(clean);
  };

  const handleSelectTicket = (ticketId) => {
    setTicketInput(ticketId);
    setSearchParams({ id: ticketId });
    handleFetchReport(ticketId);
  };

  const handleCopyId = () => {
    if (report?.id) {
      navigator.clipboard.writeText(report.id);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    return new Date(dateStr).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  // Status visual configurations
  const getStatusConfig = (status) => {
    switch (status) {
      case 'open':
        return {
          label: 'Open — under review',
          description: 'Your report is in the maintenance queue and awaiting technician dispatch.',
          badgeBg: 'bg-surface-container text-on-background border-on-background/15',
          dotBg: 'bg-on-surface-muted',
          stepIndex: 1,
        };
      case 'in_progress':
        return {
          label: 'In progress — technician active',
          description: 'A facilities technician is actively diagnosing or repairing this equipment.',
          badgeBg: 'bg-amber-50 text-amber-900 border-amber-300/80',
          dotBg: 'bg-amber-600',
          stepIndex: 2,
        };
      case 'resolved':
        return {
          label: 'Resolved',
          description: 'The equipment has been serviced, repaired, and verified operational.',
          badgeBg: 'bg-emerald-50 text-emerald-900 border-emerald-300/80',
          dotBg: 'bg-status-resolved',
          stepIndex: 3,
        };
      case 'rejected':
        return {
          label: 'Closed / declined',
          description: 'This report was reviewed by facilities staff and marked as closed.',
          badgeBg: 'bg-red-50 text-red-900 border-red-300/80',
          dotBg: 'bg-status-rejected',
          stepIndex: -1,
        };
      default:
        return {
          label: status || 'Unknown',
          description: 'Status update pending.',
          badgeBg: 'bg-surface-container text-on-background border-on-background/15',
          dotBg: 'bg-on-surface-muted',
          stepIndex: 1,
        };
    }
  };

  const currentStatusConfig = report ? getStatusConfig(report.status) : null;

  return (
    <div className="flex-grow flex flex-col pt-10 pb-16 px-gutter max-w-container-max mx-auto w-full">
      {/* Page Header */}
      <div className="max-w-3xl mx-auto w-full mb-6">
        <span className="text-xs font-headline font-medium text-primary block mb-2">
          Ticket lookup
        </span>
        <h1 className="text-3xl sm:text-4xl font-headline font-semibold text-on-background tracking-tight mb-2">
          Track report status
        </h1>
        <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
          Enter your Ticket ID to check current maintenance progress and technician notes.
        </p>
      </div>

      {/* Search Bar Card */}
      <div className="max-w-3xl mx-auto w-full mb-6">
        <form
          onSubmit={handleSearchSubmit}
          className="bg-surface-container-lowest p-2 sm:p-2.5 rounded-2xl shadow-card border border-on-background/10 flex flex-col sm:flex-row items-stretch gap-2 transition-[border-color,box-shadow] duration-150 focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary"
        >
          <div className="relative flex-grow flex items-center">
            <Search
              className="w-4 h-4 text-on-surface-muted absolute left-3.5 pointer-events-none"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <input
              type="text"
              value={ticketInput}
              onChange={(e) => setTicketInput(e.target.value)}
              placeholder="Paste Ticket ID (e.g. 550e8400-e29b-41d4-a716-446655440000)"
              aria-label="Ticket ID"
              className="w-full min-h-[44px] pl-10 pr-10 py-2 rounded-xl text-sm font-mono tabular-nums bg-transparent text-on-background placeholder:text-on-surface-muted placeholder:font-sans focus:outline-none"
            />
            {ticketInput && (
              <button
                type="button"
                onClick={() => {
                  setTicketInput('');
                  setReport(null);
                  setError(null);
                  setSearchParams({});
                }}
                className="absolute right-2 min-w-[32px] min-h-[32px] flex items-center justify-center rounded-lg text-on-surface-muted hover:text-on-background hover:bg-surface-container transition-colors"
                title="Clear input"
                aria-label="Clear ticket ID input"
              >
                <X className="w-4 h-4" strokeWidth={1.75} />
              </button>
            )}
          </div>

          <Button
            type="submit"
            variant="primary"
            size="md"
            loading={loading}
            disabled={!ticketInput.trim() || loading}
            className="sm:w-auto px-6 whitespace-nowrap shrink-0"
          >
            Track status
          </Button>
        </form>
      </div>

      {/* Loading Skeleton */}
      {loading && (
        <div className="max-w-3xl mx-auto w-full animate-pulse space-y-5">
          <div className="h-44 bg-surface-container-low rounded-2xl border border-on-background/10" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="h-52 bg-surface-container-low rounded-2xl border border-on-background/10" />
            <div className="h-52 bg-surface-container-low rounded-2xl border border-on-background/10" />
          </div>
        </div>
      )}

      {/* Error / Not Found Message */}
      {error && !loading && (
        <Card className="max-w-3xl mx-auto w-full bg-red-50/60 border-status-rejected/25 animate-fadeIn" padding="lg">
          <div className="flex items-start gap-3 mb-5">
            <div className="w-10 h-10 rounded-lg bg-red-100 text-status-rejected shrink-0 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-lg font-headline font-semibold text-on-background mb-1">
                Report not found
              </h2>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                {error}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={() => {
                setTicketInput('');
                setError(null);
                setSearchParams({});
              }}
            >
              Try another ID
            </Button>
            <Button
              to="/report"
              variant="primary"
              size="md"
              icon={<Plus className="w-4 h-4" strokeWidth={1.75} />}
            >
              Report an issue
            </Button>
          </div>
        </Card>
      )}

      {/* Empty State: Hero-Style Tracking Diagram */}
      {!report && !error && !loading && <TrackingFlowDiagram />}

      {/* Main Report Details Display */}
      {report && !loading && (
        <div className="max-w-3xl mx-auto w-full space-y-6 animate-fadeIn">
          {/* Top Status Banner Card */}
          <Card padding="lg">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-on-background/10">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium text-on-surface-muted">
                    Ticket ID
                  </span>
                  <span className="font-mono text-xs sm:text-sm font-semibold tabular-nums text-on-background bg-surface-container-low px-2.5 py-1 rounded-lg border border-on-background/10 select-all">
                    {report.id}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyId}
                    className="min-h-[32px] px-2.5 py-1 rounded-lg text-xs font-medium text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                    title="Copy Ticket ID"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-status-resolved" strokeWidth={2} aria-hidden="true" />
                        <span className="text-status-resolved">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="text-xs text-on-surface-variant tabular-nums">
                  Reported on <strong className="font-medium text-on-background">{formatDate(report.createdAt)}</strong>
                </p>
              </div>

              {/* Status Badge */}
              <div
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 ${currentStatusConfig.badgeBg}`}
              >
                <span className={`w-2 h-2 rounded-full ${currentStatusConfig.dotBg}`} />
                <span>{currentStatusConfig.label}</span>
              </div>
            </div>

            {/* Workflow Progress Stepper (if not rejected) */}
            {report.status !== 'rejected' ? (
              <div className="pt-8 pb-3">
                <div className="relative flex items-center justify-between max-w-2xl mx-auto">
                  {/* Connecting Line Background */}
                  <div className="absolute left-6 right-6 top-5 h-0.5 bg-surface-container-highest z-0" />

                  {/* Active Progress Fill */}
                  <div
                    className="absolute left-6 top-5 h-0.5 bg-primary transition-[width] duration-500 z-0"
                    style={{
                      width:
                        currentStatusConfig.stepIndex === 1
                          ? '0%'
                          : currentStatusConfig.stepIndex === 2
                          ? 'calc(50% - 24px)'
                          : 'calc(100% - 48px)',
                    }}
                  />

                  {/* Step 1: Submitted */}
                  <div className="relative z-10 flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors duration-200 ${
                        currentStatusConfig.stepIndex >= 1
                          ? 'bg-primary border-primary text-on-primary'
                          : 'bg-surface-container-lowest border-on-background/15 text-on-surface-muted'
                      }`}
                    >
                      <Check className="w-4 h-4" strokeWidth={2.25} aria-hidden="true" />
                    </div>
                    <span className="text-xs font-headline font-semibold text-on-background mt-2.5 text-center">
                      1. Logged
                    </span>
                    <span className="text-[11px] text-on-surface-muted hidden sm:block text-center">
                      Report received
                    </span>
                  </div>

                  {/* Step 2: In Progress */}
                  <div className="relative z-10 flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors duration-200 ${
                        currentStatusConfig.stepIndex >= 3
                          ? 'bg-primary border-primary text-on-primary'
                          : currentStatusConfig.stepIndex === 2
                          ? 'bg-amber-600 border-amber-600 text-white'
                          : 'bg-surface-container-lowest border-on-background/15 text-on-surface-muted'
                      }`}
                    >
                      {currentStatusConfig.stepIndex >= 3 ? (
                        <Check className="w-4 h-4" strokeWidth={2.25} aria-hidden="true" />
                      ) : (
                        <Wrench className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                      )}
                    </div>
                    <span className="text-xs font-headline font-semibold text-on-background mt-2.5 text-center">
                      2. In progress
                    </span>
                    <span className="text-[11px] text-on-surface-muted hidden sm:block text-center">
                      Technician assigned
                    </span>
                  </div>

                  {/* Step 3: Resolved */}
                  <div className="relative z-10 flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors duration-200 ${
                        currentStatusConfig.stepIndex >= 3
                          ? 'bg-status-resolved border-status-resolved text-white'
                          : 'bg-surface-container-lowest border-on-background/15 text-on-surface-muted'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                    </div>
                    <span className="text-xs font-headline font-semibold text-on-background mt-2.5 text-center">
                      3. Resolved
                    </span>
                    <span className="text-[11px] text-on-surface-muted hidden sm:block text-center">
                      Repaired & tested
                    </span>
                  </div>
                </div>

                <p className="text-center text-xs sm:text-sm text-on-surface-variant mt-6 bg-surface-container-low py-2.5 px-4 rounded-xl max-w-xl mx-auto border border-on-background/10">
                  {currentStatusConfig.description}
                </p>
              </div>
            ) : (
              /* Rejection Callout */
              <div className="pt-6 pb-2">
                <div className="bg-red-50 border border-status-rejected/25 rounded-xl p-4 sm:p-5 text-left flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-status-rejected shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
                  <div>
                    <span className="font-headline font-semibold text-sm text-status-rejected block mb-1">
                      Reason for closure
                    </span>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      {report.rejectionReason ||
                        'This ticket was closed by facilities management (for example: duplicate report, replaced hardware, or inspection confirmed normal operation).'}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Community Multi-Report Boost Banner */}
            {report.reportCount > 1 && (
              <div className="mt-4 p-4 rounded-xl bg-amber-50 border border-amber-300/70 flex items-start gap-3">
                <Layers className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
                <div className="text-xs text-on-background">
                  <span className="font-headline font-semibold text-amber-900 block mb-0.5 tabular-nums">
                    Priority elevated — reported by {report.reportCount} students
                  </span>
                  <span className="text-on-surface-variant leading-relaxed">
                    Multiple students flagged this equipment, boosting queue priority for technician dispatch.
                  </span>
                </div>
              </div>
            )}

            {/* Merged Notice */}
            {report.mergedInto && (
              <div className="mt-4 p-4 rounded-xl bg-primary/5 border border-primary/20 flex items-start gap-3">
                <Link2 className="w-4 h-4 text-primary shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
                <div className="text-xs text-on-background">
                  <span className="font-headline font-semibold text-primary block mb-0.5">
                    Merged into master ticket
                  </span>
                  <span className="text-on-surface-variant leading-relaxed">
                    Consolidated into{' '}
                    <button
                      type="button"
                      onClick={() => handleSelectTicket(report.mergedInto)}
                      className="font-mono font-semibold text-primary underline hover:text-primary-container inline-flex items-center gap-0.5"
                    >
                      <span>{report.mergedInto}</span>
                      <ArrowRight className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
                    </button>{' '}
                    for unified servicing.
                  </span>
                </div>
              </div>
            )}
          </Card>

          {/* Main Details & Photo Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {/* Left Column: Equipment & Location Details + Audit Log */}
            <div className={report.photoUrl ? 'md:col-span-7 space-y-6' : 'md:col-span-12 space-y-6'}>
              <Card padding="md">
                <h2 className="text-base font-headline font-semibold text-on-background mb-5 flex items-center gap-2">
                  <ClipboardList className="w-4 h-4 text-primary" strokeWidth={1.75} aria-hidden="true" />
                  Equipment & location details
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                  <div className="p-3.5 rounded-xl bg-surface-container-low border border-on-background/10">
                    <span className="text-on-surface-muted font-medium block mb-1">
                      Equipment type
                    </span>
                    <span className="font-headline font-semibold text-on-background text-sm">
                      {report.deviceType}
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-surface-container-low border border-on-background/10">
                    <span className="text-on-surface-muted font-medium block mb-1">
                      Asset / tag number
                    </span>
                    <span className="font-mono font-semibold tabular-nums text-on-background text-sm">
                      {report.deviceNumberVisible && report.deviceNumber
                        ? report.deviceNumber
                        : 'Not visible / missing tag'}
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-surface-container-low border border-on-background/10">
                    <span className="text-on-surface-muted font-medium block mb-1">
                      Campus building
                    </span>
                    <span className="font-headline font-semibold text-on-background text-sm">
                      {report.buildingName || 'Main Campus'}
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-surface-container-low border border-on-background/10">
                    <span className="text-on-surface-muted font-medium block mb-1">
                      Room / lab number
                    </span>
                    <span className="font-headline font-semibold text-on-background text-sm tabular-nums">
                      {report.roomName || 'Lab Room'}
                    </span>
                  </div>

                  {report.labType && (
                    <div className="sm:col-span-2 p-3.5 rounded-xl bg-surface-container-low border border-on-background/10">
                      <span className="text-on-surface-muted font-medium block mb-1">
                        Laboratory specialization
                      </span>
                      <span className="font-headline font-semibold text-on-background text-sm">
                        {report.labType}
                      </span>
                    </div>
                  )}

                  {report.resolvedAt && (
                    <div className="sm:col-span-2 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
                      <span className="text-emerald-800 font-medium block mb-1">
                        Resolved on
                      </span>
                      <span className="font-headline font-semibold text-emerald-900 text-sm tabular-nums">
                        {formatDate(report.resolvedAt)}
                      </span>
                    </div>
                  )}
                </div>
              </Card>

              {/* Status Transition Audit Log */}
              {report.statusHistory && report.statusHistory.length > 0 && (
                <Card padding="md">
                  <h2 className="text-base font-headline font-semibold text-on-background mb-5 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-primary" strokeWidth={1.75} aria-hidden="true" />
                    Maintenance activity log
                  </h2>

                  <div className="space-y-4 relative pl-4 border-l-2 border-primary/20 ml-2">
                    {/* Initial Submission Log */}
                    <div className="relative">
                      <span className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-surface-container-lowest" />
                      <div className="text-xs">
                        <span className="font-headline font-semibold text-on-background block">
                          Report received & queued
                        </span>
                        <span className="text-[11px] text-on-surface-muted tabular-nums">
                          {formatDate(report.createdAt)} · Automated campus intake
                        </span>
                      </div>
                    </div>

                    {/* Historical Updates */}
                    {report.statusHistory.map((hist) => (
                      <div key={hist.id} className="relative">
                        <span className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-primary-container ring-4 ring-surface-container-lowest" />
                        <div className="text-xs">
                          <span className="font-headline font-semibold text-on-background block">
                            Status updated to{' '}
                            <span className="capitalize text-primary">
                              {hist.status.replace('_', ' ')}
                            </span>
                          </span>
                          <span className="text-[11px] text-on-surface-muted tabular-nums">
                            {formatDate(hist.changedAt)} · {hist.changedBy || 'Facilities staff'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              )}
            </div>

            {/* Right Column: Photo Evidence (if uploaded) */}
            {report.photoUrl && (
              <div className="md:col-span-5 space-y-6">
                <Card padding="md" className="flex flex-col">
                  <h3 className="text-base font-headline font-semibold text-on-background mb-3.5 flex items-center gap-2">
                    <ImageIcon className="w-4 h-4 text-primary" strokeWidth={1.75} aria-hidden="true" />
                    Submitted photo evidence
                  </h3>

                  <button
                    type="button"
                    onClick={() => setPreviewPhoto(true)}
                    className="relative rounded-xl overflow-hidden border border-on-background/10 group cursor-pointer aspect-video bg-surface-container text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                    aria-label="Enlarge submitted photo evidence"
                  >
                    <img
                      src={getFullImageUrl(report.photoUrl)}
                      alt="Submitted fault evidence"
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-on-background/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-medium">
                      <span className="bg-on-background/80 px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5">
                        <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                        Enlarge photo
                      </span>
                    </div>
                  </button>
                </Card>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Photo Enlarge Modal */}
      {previewPhoto && report?.photoUrl && (
        <div
          onClick={() => setPreviewPhoto(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Photo evidence preview"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-surface-container-lowest rounded-2xl overflow-hidden shadow-modal border border-on-background/15"
          >
            <div className="flex justify-between items-center px-5 py-3.5 border-b border-on-background/10">
              <span className="font-headline font-semibold text-sm text-on-background">
                Photo evidence — {report.deviceType}
              </span>
              <button
                type="button"
                onClick={() => setPreviewPhoto(false)}
                className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-on-surface-muted hover:text-on-background hover:bg-surface-container transition-colors"
                aria-label="Close photo preview"
              >
                <X className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </div>
            <div className="p-4 bg-black/95 flex items-center justify-center max-h-[75vh]">
              <img
                src={getFullImageUrl(report.photoUrl)}
                alt="Enlarged photo preview"
                className="max-h-[70vh] w-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
