import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Loader2,
  MapPin,
  Maximize2,
  Wrench,
  X,
  XCircle,
} from 'lucide-react';
import { getReportById, updateReportStatus } from '../api/admin';
import { getFullImageUrl } from '../api/client';
import Badge from '../components/Badge';
import Card from '../components/Card';
import Button from '../components/Button';
import Modal from '../components/Modal';
import { Select, Textarea } from '../components/FormField';

export default function ReportDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Status update state
  const [newStatus, setNewStatus] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [statusSuccess, setStatusSuccess] = useState(null);
  const [rejectError, setRejectError] = useState(null);
  const [previewPhoto, setPreviewPhoto] = useState(false);
  const fetchSeqRef = useRef(0);

  const loadReport = useCallback(async (signal) => {
    const seq = ++fetchSeqRef.current;
    try {
      setLoading(true);
      setError(null);
      const data = await getReportById(id, signal ? { signal } : {});
      if (signal?.aborted || seq !== fetchSeqRef.current) return;
      setReport(data);
      setNewStatus(data.status);
    } catch (err) {
      if (signal?.aborted || seq !== fetchSeqRef.current) return;
      setError(err.message || 'Failed to load report detail.');
    } finally {
      if (!signal?.aborted && seq === fetchSeqRef.current) {
        setLoading(false);
      }
    }
  }, [id]);

  useEffect(() => {
    const controller = new AbortController();
    loadReport(controller.signal);
    return () => controller.abort();
  }, [loadReport]);

  // Calculate unified chronological timeline events (Oldest to Newest)
  const timelineEvents = useMemo(() => {
    if (!report) return [];

    const events = [];

    // 1. Initial Report Creation Event
    events.push({
      id: 'created',
      title: 'Ticket Created & Filed',
      subtitle: `Reported by Student ${report.reporters?.[0]?.studentCode || 'Reporter'}`,
      timestamp: report.createdAt,
      status: 'open',
      type: 'creation',
    });

    // 2. Status Transition History Events
    if (report.statusHistory && report.statusHistory.length > 0) {
      report.statusHistory.forEach((hist, idx) => {
        // Exclude duplicate initial 'open' log that occurs within 3 seconds of report creation
        const isDuplicateInitial =
          hist.status === 'open' &&
          Math.abs(new Date(hist.changedAt) - new Date(report.createdAt)) < 3000;

        if (!isDuplicateInitial) {
          let title = 'Status Updated';
          if (hist.status === 'in_progress') {
            title = 'Moved to In Progress';
          } else if (hist.status === 'resolved') {
            title = 'Marked as Resolved';
          } else if (hist.status === 'rejected') {
            title = 'Report Rejected / Closed';
          } else if (hist.status === 'open') {
            title = 'Re-opened Ticket';
          }

          events.push({
            id: hist.id || `hist-${idx}`,
            title,
            subtitle: `Updated by ${hist.changedBy || 'Facilities Staff'}`,
            timestamp: hist.changedAt,
            status: hist.status,
            type: 'transition',
          });
        }
      });
    }

    // Sort strictly chronological (Oldest at top -> Newest / Current status at bottom)
    return events.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
  }, [report]);

  const handleStatusChangeRequest = async (e) => {
    e.preventDefault();
    setStatusSuccess(null);
    setError(null);

    if (newStatus === report.status) {
      return;
    }

    if (newStatus === 'rejected') {
      setRejectionReason('');
      setRejectError(null);
      setShowRejectModal(true);
      return;
    }

    try {
      setUpdatingStatus(true);
      await updateReportStatus(id, { status: newStatus });
      setStatusSuccess(`Status successfully updated to "${newStatus.replace('_', ' ')}".`);
      await loadReport();
    } catch (err) {
      setError(err.message || 'Failed to update status.');
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleConfirmRejection = async () => {
    if (!rejectionReason.trim()) {
      setRejectError('Please provide a specific reason for rejecting this report.');
      return;
    }

    try {
      setUpdatingStatus(true);
      setRejectError(null);
      await updateReportStatus(id, {
        status: 'rejected',
        rejectionReason: rejectionReason.trim(),
      });
      setShowRejectModal(false);
      setStatusSuccess('Report marked as rejected with reason.');
      await loadReport();
    } catch (err) {
      setRejectError(err.message || 'Failed to reject report.');
    } finally {
      setUpdatingStatus(false);
    }
  };

  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center">
        <Loader2 className="w-6 h-6 text-primary animate-spin mb-3" strokeWidth={1.6} />
        <span className="text-sm font-headline font-medium text-on-surface-variant">
          Loading report details
        </span>
      </div>
    );
  }

  if (error && !report) {
    return (
      <div className="py-12 max-w-lg mx-auto text-center">
        <div className="p-6 bg-red-50/70 rounded-2xl border border-status-rejected/25 text-status-rejected mb-4 flex flex-col items-center gap-2">
          <AlertCircle className="w-6 h-6" strokeWidth={1.6} />
          <p className="font-headline font-semibold text-lg">Report not found</p>
          <p className="text-sm">{error}</p>
        </div>
        <Button variant="primary" size="md" onClick={() => navigate('/reports')}>
          Back to all reports
        </Button>
      </div>
    );
  }

  const isOpen = report.status === 'open';
  const isUnderRepair = report.status === 'in_progress';
  const isResolved = report.status === 'resolved';
  const stageOneDone = isUnderRepair || isResolved;
  const stageTwoDone = isResolved;

  const formatStageTime = (timestamp) => {
    if (!timestamp) return '';
    return new Date(timestamp).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const sortedHistory = [...(report.statusHistory || [])].sort(
    (a, b) => new Date(a.changedAt) - new Date(b.changedAt)
  );
  const getLatestStatusEntry = (targetStatus) => {
    for (let i = sortedHistory.length - 1; i >= 0; i -= 1) {
      if (sortedHistory[i].status === targetStatus) return sortedHistory[i];
    }
    return null;
  };
  const inProgressEntry = getLatestStatusEntry('in_progress');
  const resolvedEntry = getLatestStatusEntry('resolved');

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Top Bar Summary & Back Navigation */}
      <div className="space-y-3">
        <Link
          to="/reports"
          className="inline-flex items-center gap-2 text-sm font-headline font-semibold text-primary hover:underline"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.6} />
          <span>Back to all reports</span>
        </Link>

        <div className="bg-surface-container-lowest p-5 sm:p-6 rounded-2xl border border-on-background/10 shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h2 className="text-2xl sm:text-[26px] font-headline font-semibold text-on-background tracking-tight capitalize leading-tight">
                {report.deviceType.replace('_', ' ')}
              </h2>
              {report.deviceNumber && (
                <span className="font-mono text-sm font-medium px-2.5 py-1 rounded-md bg-surface-container border border-on-background/10 text-on-surface-variant tabular-nums">
                  {report.deviceNumber}
                </span>
              )}
            </div>
            <span className="text-sm font-sans text-on-surface-muted mt-1.5 block tabular-nums">
              Logged{' '}
              {new Date(report.createdAt).toLocaleDateString(undefined, {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </span>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <Badge status={report.status} />
            {report.reportCount > 1 && (
              <span className="px-2.5 py-1 rounded-md text-sm font-mono font-semibold tabular-nums bg-red-50/80 text-status-rejected border border-status-rejected/20">
                {report.reportCount} student reports
              </span>
            )}
          </div>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="px-4 py-3.5 rounded-xl bg-red-50/70 border border-status-rejected/25 text-status-rejected text-sm font-medium flex items-center justify-between gap-3 animate-fadeIn"
        >
          <span className="flex items-center gap-2">
            <AlertCircle className="w-[18px] h-[18px] shrink-0" strokeWidth={1.6} />
            <span>{error}</span>
          </span>
          <button
            type="button"
            onClick={() => setError(null)}
            className="p-1.5 rounded-md text-status-rejected hover:bg-status-rejected/10 transition-colors"
            aria-label="Dismiss error notification"
          >
            <X className="w-4 h-4" strokeWidth={1.6} />
          </button>
        </div>
      )}

      {statusSuccess && (
        <div className="px-4 py-3.5 rounded-xl bg-emerald-50/70 border border-status-resolved/25 text-status-resolved text-sm font-medium flex items-center justify-between gap-3 animate-fadeIn">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-[18px] h-[18px] shrink-0" strokeWidth={1.6} />
            <span>{statusSuccess}</span>
          </span>
          <button
            type="button"
            onClick={() => setStatusSuccess(null)}
            className="p-1.5 rounded-md text-status-resolved hover:bg-status-resolved/10 transition-colors"
            aria-label="Dismiss notification"
          >
            <X className="w-4 h-4" strokeWidth={1.6} />
          </button>
        </div>
      )}

      {/* Ticket Lifecycle Stepper */}
      <div className="bg-surface-container-lowest p-5 sm:p-6 rounded-2xl border border-on-background/10 shadow-subtle">
        <div className="flex items-center justify-between gap-2 mb-4">
          <h3 className="font-headline font-semibold text-lg text-on-background tracking-tight">
            Repair progress
          </h3>
          <span className="text-sm font-mono font-medium text-on-surface-muted tabular-nums">
            {report.status === 'rejected'
              ? 'Closed'
              : isResolved
              ? 'Stage 3 / 3'
              : isUnderRepair
              ? 'Stage 2 / 3'
              : 'Stage 1 / 3'}
          </span>
        </div>

        {report.status === 'rejected' ? (
          <div className="flex items-center gap-3.5 p-4 rounded-xl bg-red-50/70 border border-status-rejected/25">
            <div className="w-10 h-10 rounded-lg bg-status-rejected text-white flex items-center justify-center shrink-0">
              <XCircle className="w-5 h-5" strokeWidth={1.6} />
            </div>
            <div>
              <span className="font-headline font-semibold text-base text-status-rejected block">
                Report rejected
              </span>
              <span className="text-sm font-sans text-on-surface-variant mt-0.5 block">
                {report.rejectionReason || 'Marked as invalid or unactionable.'}
              </span>
            </div>
          </div>
        ) : (
          <>
            {/* Desktop Horizontal Hero-Style Pipeline */}
            <div className="hidden sm:grid sm:grid-cols-[1fr_44px_1fr_44px_1fr] items-center">
              {/* Node 01: Report filed */}
              <div
                className={`rounded-xl border p-4 transition-colors ${
                  isOpen
                    ? 'bg-primary border-primary text-on-primary shadow-subtle'
                    : 'bg-surface-container-low border-primary/30 text-on-background'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <Check
                    className={`w-[18px] h-[18px] ${isOpen ? 'text-white' : 'text-primary'}`}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span
                    className={`font-mono text-xs font-semibold tabular-nums ${
                      isOpen ? 'text-white/80' : 'text-on-surface-muted'
                    }`}
                  >
                    01
                  </span>
                </div>
                <div className="text-[15px] font-headline font-semibold leading-tight">
                  Report filed
                </div>
                <div
                  className={`text-sm mt-1 truncate tabular-nums ${
                    isOpen ? 'text-white/85' : 'text-on-surface-variant'
                  }`}
                >
                  {formatStageTime(report.createdAt)}
                </div>
              </div>

              {/* SVG Connector 01 -> 02 */}
              <svg viewBox="0 0 44 24" className="w-full h-6 overflow-visible" preserveAspectRatio="none" aria-hidden="true">
                <line
                  x1="0"
                  y1="12"
                  x2="44"
                  y2="12"
                  stroke={stageOneDone ? '#004349' : 'rgba(20,25,26,0.16)'}
                  strokeWidth="1.5"
                />
                {isOpen && (
                  <line
                    x1="0"
                    y1="12"
                    x2="44"
                    y2="12"
                    stroke="#004349"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="diagram-trace"
                  />
                )}
              </svg>

              {/* Node 02: Under repair */}
              <div
                className={`rounded-xl border p-4 transition-colors ${
                  isUnderRepair
                    ? 'bg-amber-600 border-amber-600 text-white shadow-subtle'
                    : stageTwoDone
                    ? 'bg-surface-container-low border-primary/30 text-on-background'
                    : 'bg-surface-container-low border-on-background/10 text-on-surface-muted'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <Wrench
                    className={`w-[18px] h-[18px] ${
                      isUnderRepair
                        ? 'text-white'
                        : stageTwoDone
                        ? 'text-primary'
                        : 'text-on-surface-muted'
                    }`}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span
                    className={`font-mono text-xs font-semibold tabular-nums ${
                      isUnderRepair ? 'text-white/80' : 'text-on-surface-muted'
                    }`}
                  >
                    02
                  </span>
                </div>
                <div
                  className={`text-[15px] font-headline font-semibold leading-tight ${
                    isUnderRepair || stageTwoDone ? '' : 'text-on-background'
                  }`}
                >
                  Under repair
                </div>
                <div
                  className={`text-sm mt-1 truncate tabular-nums ${
                    isUnderRepair ? 'text-white/85' : 'text-on-surface-variant'
                  }`}
                >
                  {inProgressEntry
                    ? formatStageTime(inProgressEntry.changedAt)
                    : stageTwoDone
                    ? 'Completed'
                    : 'Awaiting technician'}
                </div>
              </div>

              {/* SVG Connector 02 -> 03 */}
              <svg viewBox="0 0 44 24" className="w-full h-6 overflow-visible" preserveAspectRatio="none" aria-hidden="true">
                <line
                  x1="0"
                  y1="12"
                  x2="44"
                  y2="12"
                  stroke={isResolved ? '#047857' : 'rgba(20,25,26,0.16)'}
                  strokeWidth="1.5"
                />
                {isUnderRepair && (
                  <line
                    x1="0"
                    y1="12"
                    x2="44"
                    y2="12"
                    stroke="#b45309"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="diagram-trace"
                  />
                )}
              </svg>

              {/* Node 03: Resolved */}
              <div
                className={`rounded-xl border p-4 transition-colors ${
                  isResolved
                    ? 'bg-status-resolved border-status-resolved text-white shadow-subtle'
                    : 'bg-surface-container-low border-on-background/10 text-on-surface-muted'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <CheckCircle2
                    className={`w-[18px] h-[18px] ${
                      isResolved ? 'text-white' : 'text-on-surface-muted'
                    }`}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span
                    className={`font-mono text-xs font-semibold tabular-nums ${
                      isResolved ? 'text-white/80' : 'text-on-surface-muted'
                    }`}
                  >
                    03
                  </span>
                </div>
                <div
                  className={`text-[15px] font-headline font-semibold leading-tight ${
                    isResolved ? '' : 'text-on-background'
                  }`}
                >
                  Resolved
                </div>
                <div
                  className={`text-sm mt-1 truncate tabular-nums ${
                    isResolved ? 'text-white/85' : 'text-on-surface-variant'
                  }`}
                >
                  {resolvedEntry
                    ? formatStageTime(resolvedEntry.changedAt)
                    : isResolved
                    ? 'Operational'
                    : 'Pending fix'}
                </div>
              </div>
            </div>

            {/* Mobile Vertical Pipeline */}
            <div className="flex flex-col gap-2 sm:hidden">
              <div
                className={`rounded-xl border p-3.5 flex items-center justify-between gap-3 ${
                  isOpen
                    ? 'bg-primary border-primary text-on-primary'
                    : 'bg-surface-container-low border-primary/30 text-on-background'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Check className={`w-4 h-4 shrink-0 ${isOpen ? 'text-white' : 'text-primary'}`} strokeWidth={2} />
                  <div className="min-w-0">
                    <div className="text-[15px] font-headline font-semibold truncate">01 · Report filed</div>
                    <div className={`text-sm truncate tabular-nums ${isOpen ? 'text-white/85' : 'text-on-surface-variant'}`}>
                      {formatStageTime(report.createdAt)}
                    </div>
                  </div>
                </div>
              </div>

              <div className="h-3 w-px bg-on-background/20 ml-5" aria-hidden="true" />

              <div
                className={`rounded-xl border p-3.5 flex items-center justify-between gap-3 ${
                  isUnderRepair
                    ? 'bg-amber-600 border-amber-600 text-white'
                    : stageTwoDone
                    ? 'bg-surface-container-low border-primary/30 text-on-background'
                    : 'bg-surface-container-low border-on-background/10 text-on-surface-muted'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Wrench
                    className={`w-4 h-4 shrink-0 ${
                      isUnderRepair ? 'text-white' : stageTwoDone ? 'text-primary' : 'text-on-surface-muted'
                    }`}
                    strokeWidth={1.75}
                  />
                  <div className="min-w-0">
                    <div className={`text-[15px] font-headline font-semibold truncate ${isUnderRepair || stageTwoDone ? '' : 'text-on-background'}`}>
                      02 · Under repair
                    </div>
                    <div className={`text-sm truncate tabular-nums ${isUnderRepair ? 'text-white/85' : 'text-on-surface-variant'}`}>
                      {inProgressEntry
                        ? formatStageTime(inProgressEntry.changedAt)
                        : stageTwoDone
                        ? 'Completed'
                        : 'Awaiting technician'}
                    </div>
                  </div>
                </div>
              </div>

              <div className="h-3 w-px bg-on-background/20 ml-5" aria-hidden="true" />

              <div
                className={`rounded-xl border p-3.5 flex items-center justify-between gap-3 ${
                  isResolved
                    ? 'bg-status-resolved border-status-resolved text-white'
                    : 'bg-surface-container-low border-on-background/10 text-on-surface-muted'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 ${isResolved ? 'text-white' : 'text-on-surface-muted'}`}
                    strokeWidth={1.75}
                  />
                  <div className="min-w-0">
                    <div className={`text-[15px] font-headline font-semibold truncate ${isResolved ? '' : 'text-on-background'}`}>
                      03 · Resolved
                    </div>
                    <div className={`text-sm truncate tabular-nums ${isResolved ? 'text-white/85' : 'text-on-surface-variant'}`}>
                      {resolvedEntry
                        ? formatStageTime(resolvedEntry.changedAt)
                        : isResolved
                        ? 'Operational'
                        : 'Pending fix'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Top 2-Column Grid: Photo & Device Details */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
        {/* Left: Device Evidence Photo */}
        <div className="md:col-span-5">
          <Card title="Evidence photo">
            <button
              type="button"
              onClick={() => setPreviewPhoto(true)}
              className="w-full aspect-[4/3] rounded-xl overflow-hidden bg-surface-container-low border border-on-background/10 relative group cursor-zoom-in block focus:outline-none focus:ring-2 focus:ring-primary/30"
              title="Open full-size evidence photo"
            >
              <img
                src={getFullImageUrl(report.photoUrl)}
                alt="Equipment fault evidence"
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
              />
              <div className="absolute inset-0 bg-slate-900/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-sm font-headline font-medium gap-2">
                <Maximize2 className="w-4 h-4" strokeWidth={1.6} />
                <span>Inspect photo</span>
              </div>
            </button>
          </Card>
        </div>

        {/* Right: Info & Status Workflow */}
        <div className="md:col-span-7 flex flex-col gap-5">
          <Card title="Equipment & location" className="!overflow-visible">
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
              <div>
                <dt className="text-[13px] font-medium text-on-surface-muted mb-1">
                  Equipment
                </dt>
                <dd className="text-base font-headline font-semibold text-on-background capitalize">
                  {report.deviceType.replace('_', ' ')}
                </dd>
              </div>

              <div>
                <dt className="text-[13px] font-medium text-on-surface-muted mb-1">
                  Asset tag
                </dt>
                <dd className="text-base font-mono font-semibold text-on-background tabular-nums">
                  {report.deviceNumber || (
                    <span className="text-on-surface-muted font-sans font-normal">Missing tag</span>
                  )}
                </dd>
              </div>

              <div className="sm:col-span-2 pt-4 border-t border-on-background/10">
                <dt className="text-[13px] font-medium text-on-surface-muted mb-1">
                  Location
                </dt>
                <dd className="text-base font-sans font-medium text-on-background flex items-center gap-2 tabular-nums">
                  <MapPin className="w-[18px] h-[18px] text-primary shrink-0" strokeWidth={1.6} />
                  <span>
                    {report.buildingName} · Room {report.roomName}
                  </span>
                </dd>
              </div>

              {report.labType && (
                <div className="sm:col-span-2 pt-4 border-t border-on-background/10">
                  <dt className="text-[13px] font-medium text-on-surface-muted mb-1">
                    Laboratory
                  </dt>
                  <dd className="text-[15px] font-sans font-medium text-on-background">
                    {report.labType}
                  </dd>
                </div>
              )}

              {report.rejectionReason && (
                <div className="sm:col-span-2 p-4 rounded-xl bg-red-50/70 border border-status-rejected/25 text-sm text-status-rejected">
                  <span className="font-headline font-semibold block mb-1">Rejection reason</span>
                  <span>{report.rejectionReason}</span>
                </div>
              )}
            </dl>

            {/* Status Update Control */}
            <form onSubmit={handleStatusChangeRequest} className="pt-5 border-t border-on-background/10">
              <label htmlFor="statusSelect" className="text-sm font-headline font-semibold text-on-background block mb-2.5">
                Update status
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <Select
                  id="statusSelect"
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  options={[
                    { value: 'open', label: 'Open — Awaiting dispatch' },
                    { value: 'in_progress', label: 'In progress — Under repair' },
                    { value: 'resolved', label: 'Resolved — Repaired' },
                    { value: 'rejected', label: 'Rejected — Closed / unactionable' },
                  ]}
                  className="flex-grow"
                  triggerClassName="min-h-[44px] text-[15px] bg-surface-container-low"
                />
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  disabled={newStatus === report.status || updatingStatus}
                  loading={updatingStatus}
                >
                  Save status
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </div>

      {/* Bottom 2-Column Layout: Reporters & Status History */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Reporters List */}
        <div className="lg:col-span-7">
          <Card title={`Reporters (${report.reporters?.length || 0})`} bodyClassName="p-0">
            <div className="divide-y divide-on-background/10">
              {report.reporters && report.reporters.length > 0 ? (
                report.reporters.map((rep, idx) => (
                  <div key={rep.id || idx} className="p-5 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-headline font-semibold text-base shrink-0">
                      {rep.studentCode.charAt(0)}
                    </div>
                    <div className="flex-grow min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1.5">
                        <span className="font-mono font-semibold text-base text-on-background">
                          {rep.studentCode}
                        </span>
                        <span className="text-sm font-mono text-on-surface-muted tabular-nums">
                          {new Date(rep.reportedAt).toLocaleDateString(undefined, {
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-on-surface-variant mb-2.5">
                        <span>{rep.department}</span>
                        <span className="text-on-background/25" aria-hidden="true">·</span>
                        <span>{rep.stream}</span>
                        {rep.yearSemester && (
                          <>
                            <span className="text-on-background/25" aria-hidden="true">·</span>
                            <span>{rep.yearSemester}</span>
                          </>
                        )}
                        {rep.labType && (
                          <>
                            <span className="text-on-background/25" aria-hidden="true">·</span>
                            <span className="text-primary font-medium">{rep.labType}</span>
                          </>
                        )}
                      </div>
                      {rep.notes && (
                        <div className="px-3.5 py-2.5 rounded-lg bg-surface-container-low border border-on-background/10 text-[15px] font-sans text-on-surface-variant leading-relaxed">
                          &ldquo;{rep.notes}&rdquo;
                        </div>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-6 text-center text-sm text-on-surface-muted">
                  No reporter records attached
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Status History Timeline */}
        <div className="lg:col-span-5">
          <Card title="Status history">
            <div className="relative border-l border-on-background/15 ml-2.5 space-y-6 py-1">
              {timelineEvents.map((evt, idx) => {
                const isLatest = idx === timelineEvents.length - 1;

                return (
                  <div key={evt.id} className="relative pl-6">
                    {/* Timeline Node Dot */}
                    <div
                      className={`absolute -left-[7px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-surface-container-lowest ${
                        evt.status === 'resolved'
                          ? 'bg-status-resolved'
                          : evt.status === 'in_progress'
                          ? 'bg-status-in-progress'
                          : evt.status === 'rejected'
                          ? 'bg-status-rejected'
                          : 'bg-status-open'
                      }`}
                    />

                    <div className="flex flex-col">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-headline font-semibold text-[15px] text-on-background">
                          {evt.title}
                        </span>
                        {isLatest && (
                          <span className="px-2 py-0.5 rounded-md text-xs font-mono font-medium bg-primary/10 text-primary border border-primary/20">
                            Current
                          </span>
                        )}
                      </div>

                      <span className="text-sm font-mono text-on-surface-muted mt-0.5 tabular-nums">
                        {new Date(evt.timestamp).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>

                      <span className="text-sm font-sans text-on-surface-variant mt-1">
                        {evt.subtitle}
                      </span>

                      <div className="mt-2.5">
                        <Badge status={evt.status} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      </div>

      {/* Reject Modal */}
      <Modal
        isOpen={showRejectModal}
        onClose={() => setShowRejectModal(false)}
        title="Reject maintenance report"
      >
        <div className="space-y-4">
          <p className="text-sm font-sans text-on-surface-variant leading-relaxed">
            Please enter a rejection reason (for example, invalid report, hardware already replaced, or duplicate issue).
          </p>

          <Textarea
            label="Rejection reason"
            id="rejectionReason"
            placeholder="Explain why this report is being rejected"
            value={rejectionReason}
            onChange={(e) => setRejectionReason(e.target.value)}
            error={rejectError}
            required
            rows={3}
          />

          <div className="flex justify-end gap-2 pt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowRejectModal(false)}
              disabled={updatingStatus}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={handleConfirmRejection}
              loading={updatingStatus}
            >
              Confirm rejection
            </Button>
          </div>
        </div>
      </Modal>

      {/* Photo Full Modal */}
      <Modal
        isOpen={previewPhoto}
        onClose={() => setPreviewPhoto(false)}
        title="Equipment fault evidence"
        maxWidth="max-w-3xl"
      >
        <div className="flex justify-center">
          <img
            src={getFullImageUrl(report.photoUrl)}
            alt="Full evidence"
            className="max-h-[75vh] w-auto object-contain rounded-xl border border-on-background/10"
          />
        </div>
      </Modal>
    </div>
  );
}
