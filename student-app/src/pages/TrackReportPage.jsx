import { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useParams } from 'react-router-dom';
import {
  Search,
  X,
  Copy,
  Check,
  AlertTriangle,
  Info,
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

const LOCAL_STORAGE_KEY = 'campusplus_tracked_tickets';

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
  const [recentTickets, setRecentTickets] = useState([]);

  const apiBase = import.meta.env.VITE_API_BASE_URL
    ? import.meta.env.VITE_API_BASE_URL.replace('/api/v1', '')
    : 'http://localhost:5000';

  const getFullImageUrl = (url) => {
    if (!url) return '';
    if (url.startsWith('http://') || url.startsWith('https://')) return url;
    return `${apiBase}${url}`;
  };

  // Load recent tickets from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setRecentTickets(parsed);
        }
      }
    } catch {
      // Ignore localStorage errors
    }
  }, []);

  const saveRecentTicket = (ticketId, deviceType, roomName) => {
    try {
      const existing = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
      const filtered = existing.filter((item) => item.id !== ticketId);
      const updated = [
        {
          id: ticketId,
          deviceType: deviceType || 'Equipment',
          roomName: roomName || 'Campus Room',
          timestamp: new Date().toISOString(),
        },
        ...filtered,
      ].slice(0, 5); // Keep up to 5 recent
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
      setRecentTickets(updated);
    } catch {
      // Ignore
    }
  };

  const removeRecentTicket = (e, ticketId) => {
    e.stopPropagation();
    try {
      const existing = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
      const updated = existing.filter((item) => item.id !== ticketId);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
      setRecentTickets(updated);
    } catch {
      // Ignore
    }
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
      saveRecentTicket(data.id, data.deviceType, data.roomName);
    } catch (err) {
      setReport(null);
      setError(
        err.message ||
          `We could not find any maintenance report with Ticket ID "${cleanId}". Please check the ID and try again.`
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

  const handleSelectRecent = (ticketId) => {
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
      <div className="max-w-2xl mx-auto w-full text-center mb-8">
        <p className="text-sm font-medium text-primary mb-2">
          Ticket lookup
        </p>
        <h1 className="text-3xl sm:text-4xl font-headline font-semibold text-on-background tracking-tight mb-3">
          Track report status
        </h1>
        <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
          Enter your Ticket ID to view maintenance progress, equipment details, and technician updates.
        </p>
      </div>

      {/* Search Bar Card */}
      <div className="max-w-3xl mx-auto w-full mb-8">
        <form
          onSubmit={handleSearchSubmit}
          className="bg-surface-container-lowest p-2.5 sm:p-3 rounded-2xl shadow-card border border-on-background/10 flex flex-col sm:flex-row items-stretch gap-2.5 transition-[border-color,box-shadow] duration-150 focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary"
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
              className="w-full min-h-[44px] pl-10 pr-10 py-2.5 rounded-xl text-sm font-mono tabular-nums bg-transparent text-on-background placeholder:text-on-surface-muted placeholder:font-sans focus:outline-none"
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
            className="sm:w-auto px-6"
          >
            Track status
          </Button>
        </form>

        {/* Recent Search Pills */}
        {recentTickets.length > 0 && !report && !loading && (
          <div className="mt-3 flex flex-wrap items-center gap-2 px-1">
            <span className="text-xs font-medium text-on-surface-muted">Recent tickets:</span>
            {recentTickets.map((t) => (
              <div
                key={t.id}
                className="inline-flex items-center rounded-lg bg-surface-container-lowest border border-on-background/10 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => handleSelectRecent(t.id)}
                  className="inline-flex items-center gap-1.5 min-h-[32px] pl-2.5 pr-1.5 py-1 text-xs font-mono tabular-nums text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-colors"
                  title={`Track ${t.deviceType} in ${t.roomName}`}
                >
                  <span>{t.id.slice(0, 8)}</span>
                  <span className="text-[11px] text-on-surface-muted font-sans">
                    · {t.deviceType}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={(e) => removeRecentTicket(e, t.id)}
                  className="min-w-[28px] min-h-[32px] flex items-center justify-center text-on-surface-muted hover:text-status-rejected hover:bg-surface-container transition-colors"
                  title="Remove from history"
                  aria-label={`Remove ticket ${t.id.slice(0, 8)} from history`}
                >
                  <X className="w-3 h-3" strokeWidth={1.75} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Loading Skeleton */}
      {loading && (
        <div className="max-w-4xl mx-auto w-full animate-pulse space-y-6">
          <div className="h-40 bg-surface-container-low rounded-2xl border border-on-background/10" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 h-64 bg-surface-container-low rounded-2xl border border-on-background/10" />
            <div className="h-64 bg-surface-container-low rounded-2xl border border-on-background/10" />
          </div>
        </div>
      )}

      {/* Error / Not Found Message */}
      {error && !loading && (
        <Card className="max-w-2xl mx-auto w-full bg-red-50/60 border-status-rejected/25 text-center animate-fadeIn" padding="lg">
          <div className="w-12 h-12 rounded-xl bg-red-100 text-status-rejected mx-auto mb-4 flex items-center justify-center">
            <AlertTriangle className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <h2 className="text-xl font-headline font-semibold text-on-background mb-2">
            Report not found
          </h2>
          <p className="text-sm text-on-surface-variant mb-6 leading-relaxed max-w-md mx-auto">
            {error}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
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

      {/* Empty State (When no ticket is queried yet) */}
      {!report && !error && !loading && (
        <Card className="max-w-2xl mx-auto w-full text-center animate-fadeIn" padding="lg">
          <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary mx-auto mb-4 flex items-center justify-center">
            <Search className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <h2 className="text-xl font-headline font-semibold text-on-background mb-2">
            Check maintenance progress
          </h2>
          <p className="text-sm text-on-surface-variant max-w-md mx-auto mb-6 leading-relaxed">
            Paste your Ticket ID above to see current repair status, equipment details, and technician notes.
          </p>

          <div className="bg-surface-container-low p-5 rounded-xl border border-on-background/10 max-w-md mx-auto text-left">
            <div className="flex items-center gap-2 text-xs font-semibold text-primary mb-2.5">
              <Info className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>Where to find your Ticket ID</span>
            </div>
            <ul className="text-xs text-on-surface-variant space-y-2 leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="text-primary font-medium">•</span>
                <span>Shown on the <strong className="text-on-background font-medium">confirmation page</strong> immediately after submitting a fault report.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-medium">•</span>
                <span>Uses UUID format such as <code className="font-mono text-on-background bg-surface-container-lowest px-1.5 py-0.5 rounded border border-on-background/10">550e8400-e29b-41d4-a716-446655440000</code>.</span>
              </li>
            </ul>
          </div>
        </Card>
      )}

      {/* Main Report Details Display */}
      {report && !loading && (
        <div className="max-w-4xl mx-auto w-full space-y-6 animate-fadeIn">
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
                    className="min-h-[32px] px-2.5 py-1 rounded-lg text-xs font-medium text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-colors inline-flex items-center gap-1.5"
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
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border text-xs font-semibold ${currentStatusConfig.badgeBg}`}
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
                      onClick={() => handleSelectRecent(report.mergedInto)}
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
