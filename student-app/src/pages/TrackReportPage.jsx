import { useState, useEffect, useCallback, useRef } from 'react';
import { useSearchParams, useParams } from 'react-router-dom';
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
  Maximize2,
  ClipboardList,
  Plus,
  XCircle,
  ArrowRight,
} from 'lucide-react';
import { trackReport } from '../api/reports';
import { getFullImageUrl } from '../api/client';
import { copyText } from '../utils/clipboard';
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
    </Card>
  );
}

function normalizeTicketId(ticketId) {
  return String(ticketId || '')
    .trim()
    .replace(/^(ticket\s*id|report\s*id|id)\s*[:#-]?\s*/i, '')
    .replace(/^["'`#]+|["'`]+$/g, '')
    .trim();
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
  const fetchSeqRef = useRef(0);
  const abortControllerRef = useRef(null);

  // Fetch report data with cancellation & stale-response guard
  const handleFetchReport = useCallback(async (ticketId) => {
    const cleanId = normalizeTicketId(ticketId);
    if (!cleanId) return;

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const controller = new AbortController();
    abortControllerRef.current = controller;
    const seq = ++fetchSeqRef.current;

    setLoading(true);
    setError(null);

    try {
      const data = await trackReport(cleanId, { signal: controller.signal });
      if (controller.signal.aborted || seq !== fetchSeqRef.current) return;
      setReport(data);
    } catch (err) {
      if (
        controller.signal.aborted ||
        seq !== fetchSeqRef.current ||
        err?.name === 'CanceledError' ||
        err?.code === 'ERR_CANCELED'
      ) {
        return;
      }
      setReport(null);
      setError(
        err.message ||
          `No maintenance report matches Ticket ID "${cleanId}". Check the ID and try again.`
      );
    } finally {
      if (!controller.signal.aborted && seq === fetchSeqRef.current) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  // Silent real-time background refresh every 15s (and when tab refocuses) for open/in-progress tickets
  useEffect(() => {
    const activeId = report?.id;
    const isFinal = report?.status === 'resolved' || report?.status === 'rejected';
    if (!activeId || isFinal) return undefined;

    let cancelled = false;
    const refreshSilently = async () => {
      try {
        const fresh = await trackReport(activeId);
        if (!cancelled && fresh) {
          setReport(fresh);
        }
      } catch {
        // Keep current visible ticket snapshot on transient background poll failure
      }
    };

    const intervalId = setInterval(refreshSilently, 15000);
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        refreshSilently();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      cancelled = true;
      clearInterval(intervalId);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [report?.id, report?.status]);

  // Sync with URL param (single source of truth for fetching)
  useEffect(() => {
    if (queryId) {
      const clean = normalizeTicketId(queryId);
      setTicketInput(clean);
      handleFetchReport(clean);
    } else {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      setReport(null);
      setError(null);
      setLoading(false);
    }
  }, [queryId, handleFetchReport]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const clean = normalizeTicketId(ticketInput);
    if (!clean) return;

    setTicketInput(clean);
    if (clean === normalizeTicketId(queryId)) {
      if (loading) return;
      handleFetchReport(clean);
    } else {
      setSearchParams({ id: clean });
    }
  };

  const handleSelectTicket = (ticketId) => {
    const clean = normalizeTicketId(ticketId);
    if (!clean) return;
    setTicketInput(clean);
    if (clean === normalizeTicketId(queryId)) {
      handleFetchReport(clean);
    } else {
      setSearchParams({ id: clean });
    }
  };

  const handleCopyId = async () => {
    if (!report?.id) return;
    if (await copyText(report.id)) {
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
          Enter your Ticket ID to check current repair status and technician notes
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

      {/* Main Report Details Display — Unified Hero-Style Ticket Card */}
      {report && !loading && (
        <Card className="max-w-3xl mx-auto w-full overflow-hidden animate-fadeIn" padding="none">
          {/* Top Header Strip */}
          <div className="px-6 py-4 border-b border-on-background/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs sm:text-sm font-semibold tabular-nums text-on-background select-all break-all sm:break-normal">
                  {report.id}
                </span>
                <button
                  type="button"
                  onClick={handleCopyId}
                  className="min-h-[28px] px-2 py-0.5 rounded-md text-xs font-medium text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0"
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
              <p className="text-xs text-on-surface-muted tabular-nums">
                Reported {formatDate(report.createdAt)}
              </p>
            </div>

            <div
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-md border text-xs font-semibold whitespace-nowrap shrink-0 w-fit ${currentStatusConfig.badgeBg}`}
            >
              <span className={`w-2 h-2 rounded-full ${currentStatusConfig.dotBg}`} />
              <span>{currentStatusConfig.label}</span>
            </div>
          </div>

          {/* Live Hero-Style Status Pipeline */}
          {report.status !== 'rejected' ? (
            <div className="px-6 py-6 border-b border-on-background/10">
              {(() => {
                const inProgressEntry = [...(report.statusHistory || [])]
                  .reverse()
                  .find((h) => h.status === 'in_progress');
                const stageOneDone = currentStatusConfig.stepIndex > 1;
                const stageTwoActive = currentStatusConfig.stepIndex === 2;
                const stageTwoDone = currentStatusConfig.stepIndex > 2;
                const stageThreeDone = currentStatusConfig.stepIndex === 3;

                return (
                  <>
                    {/* Desktop / Tablet Horizontal Node Flow */}
                    <div className="hidden sm:grid sm:grid-cols-[1fr_36px_1fr_36px_1fr] items-center">
                      {/* Node 1: Logged */}
                      <div
                        className={`rounded-xl border p-3 transition-colors ${
                          currentStatusConfig.stepIndex === 1
                            ? 'bg-primary border-primary text-on-primary shadow-subtle'
                            : stageOneDone
                            ? 'bg-surface-container-low border-primary/30 text-on-background'
                            : 'bg-surface-container-low border-on-background/10 text-on-surface-muted'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <Check
                            className={`w-4 h-4 ${
                              currentStatusConfig.stepIndex === 1 ? 'text-white' : 'text-primary'
                            }`}
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                          <span
                            className={`font-mono text-[11px] tabular-nums ${
                              currentStatusConfig.stepIndex === 1 ? 'text-white/75' : 'text-on-surface-muted'
                            }`}
                          >
                            01
                          </span>
                        </div>
                        <div className="text-xs font-headline font-semibold leading-tight">
                          Logged
                        </div>
                        <div
                          className={`text-[11px] mt-0.5 truncate tabular-nums ${
                            currentStatusConfig.stepIndex === 1 ? 'text-white/80' : 'text-on-surface-muted'
                          }`}
                        >
                          {formatDate(report.createdAt)}
                        </div>
                      </div>

                      {/* Connector 1 -> 2 */}
                      <svg viewBox="0 0 36 24" className="w-full h-6 overflow-visible" preserveAspectRatio="none" aria-hidden="true">
                        <line
                          x1="0"
                          y1="12"
                          x2="36"
                          y2="12"
                          stroke={stageOneDone ? '#004349' : 'rgba(20,25,26,0.14)'}
                          strokeWidth="1.5"
                        />
                        {currentStatusConfig.stepIndex === 1 && (
                          <line
                            x1="0"
                            y1="12"
                            x2="36"
                            y2="12"
                            stroke="#004349"
                            strokeWidth="2"
                            strokeLinecap="round"
                            className="diagram-trace"
                          />
                        )}
                      </svg>

                      {/* Node 2: In progress */}
                      <div
                        className={`rounded-xl border p-3 transition-colors ${
                          stageTwoActive
                            ? 'bg-amber-600 border-amber-600 text-white shadow-subtle'
                            : stageTwoDone
                            ? 'bg-surface-container-low border-primary/30 text-on-background'
                            : 'bg-surface-container-low border-on-background/10 text-on-surface-muted'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <Wrench
                            className={`w-4 h-4 ${
                              stageTwoActive
                                ? 'text-white'
                                : stageTwoDone
                                ? 'text-primary'
                                : 'text-on-surface-muted'
                            }`}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          <span
                            className={`font-mono text-[11px] tabular-nums ${
                              stageTwoActive ? 'text-white/80' : 'text-on-surface-muted'
                            }`}
                          >
                            02
                          </span>
                        </div>
                        <div
                          className={`text-xs font-headline font-semibold leading-tight ${
                            stageTwoActive || stageTwoDone ? '' : 'text-on-background'
                          }`}
                        >
                          In progress
                        </div>
                        <div
                          className={`text-[11px] mt-0.5 truncate tabular-nums ${
                            stageTwoActive ? 'text-white/85' : 'text-on-surface-muted'
                          }`}
                        >
                          {inProgressEntry
                            ? formatDate(inProgressEntry.changedAt)
                            : stageTwoDone
                            ? 'Completed'
                            : 'Technician review'}
                        </div>
                      </div>

                      {/* Connector 2 -> 3 */}
                      <svg viewBox="0 0 36 24" className="w-full h-6 overflow-visible" preserveAspectRatio="none" aria-hidden="true">
                        <line
                          x1="0"
                          y1="12"
                          x2="36"
                          y2="12"
                          stroke={stageThreeDone ? '#047857' : 'rgba(20,25,26,0.14)'}
                          strokeWidth="1.5"
                        />
                        {stageTwoActive && (
                          <line
                            x1="0"
                            y1="12"
                            x2="36"
                            y2="12"
                            stroke="#b45309"
                            strokeWidth="2"
                            strokeLinecap="round"
                            className="diagram-trace"
                          />
                        )}
                      </svg>

                      {/* Node 3: Resolved */}
                      <div
                        className={`rounded-xl border p-3 transition-colors ${
                          stageThreeDone
                            ? 'bg-status-resolved border-status-resolved text-white shadow-subtle'
                            : 'bg-surface-container-low border-on-background/10 text-on-surface-muted'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <CheckCircle2
                            className={`w-4 h-4 ${
                              stageThreeDone ? 'text-white' : 'text-on-surface-muted'
                            }`}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          <span
                            className={`font-mono text-[11px] tabular-nums ${
                              stageThreeDone ? 'text-white/80' : 'text-on-surface-muted'
                            }`}
                          >
                            03
                          </span>
                        </div>
                        <div
                          className={`text-xs font-headline font-semibold leading-tight ${
                            stageThreeDone ? '' : 'text-on-background'
                          }`}
                        >
                          Resolved
                        </div>
                        <div
                          className={`text-[11px] mt-0.5 truncate tabular-nums ${
                            stageThreeDone ? 'text-white/85' : 'text-on-surface-muted'
                          }`}
                        >
                          {report.resolvedAt ? formatDate(report.resolvedAt) : 'Pending fix'}
                        </div>
                      </div>
                    </div>

                    {/* Compact Mobile Vertical Flow */}
                    <div className="sm:hidden flex flex-col gap-2">
                      <div className="rounded-xl border border-primary/30 bg-surface-container-low p-3 flex items-center justify-between">
                        <span className="text-xs font-headline font-semibold text-on-background">01 · Logged</span>
                        <span className="text-[11px] text-on-surface-muted tabular-nums">{formatDate(report.createdAt)}</span>
                      </div>
                      <div
                        className={`rounded-xl border p-3 flex items-center justify-between ${
                          stageTwoActive
                            ? 'bg-amber-50 border-amber-300 text-amber-950'
                            : 'bg-surface-container-low border-on-background/10 text-on-surface-muted'
                        }`}
                      >
                        <span className="text-xs font-headline font-semibold">02 · In progress</span>
                        <span className="text-[11px] tabular-nums">
                          {inProgressEntry ? formatDate(inProgressEntry.changedAt) : stageTwoDone ? 'Completed' : 'Pending'}
                        </span>
                      </div>
                      <div
                        className={`rounded-xl border p-3 flex items-center justify-between ${
                          stageThreeDone
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                            : 'bg-surface-container-low border-on-background/10 text-on-surface-muted'
                        }`}
                      >
                        <span className="text-xs font-headline font-semibold">03 · Resolved</span>
                        <span className="text-[11px] tabular-nums">
                          {report.resolvedAt ? formatDate(report.resolvedAt) : 'Pending'}
                        </span>
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          ) : (
            /* Rejection Strip */
            <div className="px-6 py-5 border-b border-on-background/10 bg-red-50/70 flex items-start gap-3">
              <XCircle className="w-5 h-5 text-status-rejected shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
              <div>
                <span className="font-headline font-semibold text-sm text-status-rejected block mb-0.5">
                  Reason for closure
                </span>
                <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  {report.rejectionReason ||
                    'Closed by facilities management (duplicate report, replaced hardware, or verified operational).'}
                </p>
              </div>
            </div>
          )}

          {/* Community Multi-Report Priority Strip */}
          {report.reportCount > 1 && (
            <div className="px-6 py-3.5 border-b border-on-background/10 bg-amber-50/70 flex items-center gap-2.5 text-xs">
              <Layers className="w-4 h-4 text-amber-800 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span className="font-medium text-amber-950 tabular-nums">
                Priority elevated — reported by {report.reportCount} students
              </span>
            </div>
          )}

          {/* Merged Master Ticket Strip */}
          {report.mergedInto && (
            <div className="px-6 py-3.5 border-b border-on-background/10 bg-primary/5 flex items-center gap-2.5 text-xs">
              <Link2 className="w-4 h-4 text-primary shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span className="text-on-surface-variant">
                Merged into master ticket{' '}
                <button
                  type="button"
                  onClick={() => handleSelectTicket(report.mergedInto)}
                  className="font-mono font-semibold text-primary underline hover:text-primary-container inline-flex items-center gap-0.5"
                >
                  <span>{report.mergedInto}</span>
                  <ArrowRight className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </span>
            </div>
          )}

          {/* Equipment Details & Photo Evidence Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-on-background/10">
            <div className={report.photoUrl ? 'md:col-span-7 p-6' : 'md:col-span-12 p-6'}>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-4">
                <div>
                  <dt className="text-xs text-on-surface-muted mb-1">Equipment</dt>
                  <dd className="text-sm font-headline font-semibold text-on-background">
                    {report.deviceType}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs text-on-surface-muted mb-1">Asset tag</dt>
                  <dd className="text-sm font-mono font-semibold tabular-nums text-on-background">
                    {report.deviceNumberVisible && report.deviceNumber
                      ? report.deviceNumber
                      : 'Not visible'}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs text-on-surface-muted mb-1">Building</dt>
                  <dd className="text-sm font-headline font-semibold text-on-background">
                    {report.buildingName || 'Main Campus'}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs text-on-surface-muted mb-1">Room / lab</dt>
                  <dd className="text-sm font-headline font-semibold text-on-background tabular-nums">
                    {report.roomName || 'Lab Room'}
                  </dd>
                </div>

                {report.labType && (
                  <div className="col-span-2">
                    <dt className="text-xs text-on-surface-muted mb-1">Lab specialization</dt>
                    <dd className="text-sm font-headline font-semibold text-on-background">
                      {report.labType}
                    </dd>
                  </div>
                )}
              </dl>
            </div>

            {report.photoUrl && (
              <div className="md:col-span-5 p-6 flex flex-col justify-center">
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
                  <div className="absolute inset-0 bg-on-background/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-medium">
                    <span className="bg-on-background/80 px-2.5 py-1 rounded-md inline-flex items-center gap-1.5">
                      <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                      Enlarge
                    </span>
                  </div>
                </button>
              </div>
            )}
          </div>

          {/* Audit Timeline Strip (only when updates exist) */}
          {report.statusHistory && report.statusHistory.length > 0 && (
            <div className="px-6 py-5 border-t border-on-background/10 bg-surface-container-low/50">
              <div className="text-xs font-headline font-semibold text-on-background mb-3">
                Updates
              </div>
              <div className="space-y-2.5">
                {report.statusHistory.map((hist) => (
                  <div key={hist.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                    <span className="font-medium text-on-background capitalize">
                      {hist.status.replace('_', ' ')}
                    </span>
                    <span className="text-on-surface-muted tabular-nums">
                      {formatDate(hist.changedAt)} · {hist.changedBy || 'Facilities staff'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Card>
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
