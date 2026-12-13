import { useState, useEffect, useCallback, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronDown,
  Loader2,
  MapPin,
  Maximize2,
  Wrench,
  X,
  XCircle,
} from 'lucide-react';
import { getReportById, updateReportStatus } from '../api/admin';
import Badge from '../components/Badge';
import Card from '../components/Card';
import Button from '../components/Button';
import Modal from '../components/Modal';
import { Textarea } from '../components/FormField';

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

  const apiBase = import.meta.env.VITE_API_BASE_URL
    ? import.meta.env.VITE_API_BASE_URL.replace('/api/v1', '')
    : 'http://localhost:5000';

  const getFullImageUrl = (url) => {
    if (!url) return '';
    if (url.startsWith('http://') || url.startsWith('https://')) return url;
    return `${apiBase}${url}`;
  };

  const loadReport = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getReportById(id);
      setReport(data);
      setNewStatus(data.status);
    } catch (err) {
      setError(err.message || 'Failed to load report detail.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadReport();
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
        <Loader2 className="w-6 h-6 text-primary animate-spin mb-3" />
        <span className="text-[13px] font-headline font-medium text-on-surface-variant">
          Loading report details...
        </span>
      </div>
    );
  }

  if (error && !report) {
    return (
      <div className="py-12 max-w-lg mx-auto text-center">
        <div className="p-6 bg-red-50/70 rounded-2xl border border-status-rejected/25 text-status-rejected mb-4 flex flex-col items-center gap-2">
          <AlertCircle className="w-6 h-6" />
          <p className="font-headline font-semibold text-base">Report not found</p>
          <p className="text-[13px]">{error}</p>
        </div>
        <Button variant="primary" size="md" onClick={() => navigate('/reports')}>
          Back to all reports
        </Button>
      </div>
    );
  }

  const isUnderRepair = report.status === 'in_progress';
  const isResolved = report.status === 'resolved';

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Navigation Breadcrumb */}
      <div>
        <Link
          to="/reports"
          className="inline-flex items-center gap-1.5 text-[13px] font-headline font-medium text-primary hover:underline mb-3"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to reports list</span>
        </Link>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-headline font-semibold text-on-surface tracking-tight flex items-center gap-3 flex-wrap">
              <span>
                Report: <span className="capitalize">{report.deviceType.replace('_', ' ')}</span>
              </span>
              {report.deviceNumber && (
                <span className="font-mono text-xs font-medium px-2.5 py-1 rounded-md bg-surface-container border border-on-background/10 text-on-surface-variant">
                  {report.deviceNumber}
                </span>
              )}
            </h2>
            <span className="text-[13px] font-sans text-on-surface-muted mt-1 block tabular-nums">
              Submitted on{' '}
              {new Date(report.createdAt).toLocaleDateString(undefined, {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </span>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Badge status={report.status} />
            {report.reportCount > 1 && (
              <span className="px-2.5 py-0.5 rounded-md text-xs font-mono font-medium tabular-nums bg-red-50 text-status-rejected border border-status-rejected/25">
                {report.reportCount} student reports
              </span>
            )}
          </div>
        </div>
      </div>

      {statusSuccess && (
        <div className="px-4 py-3 rounded-xl bg-emerald-50/70 border border-status-resolved/25 text-status-resolved text-[13px] font-medium flex items-center justify-between gap-3 animate-fadeIn">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{statusSuccess}</span>
          </span>
          <button
            type="button"
            onClick={() => setStatusSuccess(null)}
            className="p-1 rounded-md text-status-resolved hover:bg-status-resolved/10 transition-colors"
            aria-label="Dismiss notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Ticket Lifecycle Stepper */}
      <div className="bg-surface-container-lowest p-6 rounded-2xl border border-on-background/10 shadow-card">
        <div className="flex items-center justify-between gap-2 mb-5">
          <h3 className="font-headline font-semibold text-sm text-on-surface">
            Ticket lifecycle
          </h3>
          <span className="text-xs font-mono text-on-surface-muted tabular-nums">
            Stage {report.status === 'rejected' ? 'closed' : isResolved ? '3 / 3' : isUnderRepair ? '2 / 3' : '1 / 3'}
          </span>
        </div>

        {report.status === 'rejected' ? (
          <div className="flex items-center gap-3.5 p-4 rounded-xl bg-red-50/70 border border-status-rejected/25">
            <div className="w-9 h-9 rounded-lg bg-status-rejected text-white flex items-center justify-center shrink-0">
              <XCircle className="w-5 h-5" />
            </div>
            <div>
              <span className="font-headline font-semibold text-sm text-status-rejected block">
                Report rejected & closed
              </span>
              <span className="text-[13px] font-sans text-on-surface-variant mt-0.5 block">
                {report.rejectionReason || 'This ticket has been marked as rejected or unactionable.'}
              </span>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
            {/* Step 1: Open / Filed */}
            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-primary/5 border border-primary/20">
              <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shrink-0">
                <Check className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="font-headline font-semibold text-xs text-on-surface block truncate">
                  1. Report filed
                </span>
                <span className="text-[11px] font-sans text-on-surface-variant block">
                  Logged in queue
                </span>
              </div>
            </div>

            {/* Step 2: In Progress / Under Repair */}
            <div
              className={`flex items-center gap-3 p-3.5 rounded-xl border transition-colors ${
                isUnderRepair
                  ? 'bg-amber-50/70 border-status-in-progress/35'
                  : isResolved
                  ? 'bg-primary/5 border-primary/20'
                  : 'bg-surface-container-low border-on-background/10'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  isResolved
                    ? 'bg-primary text-white'
                    : isUnderRepair
                    ? 'bg-status-in-progress text-white'
                    : 'bg-surface-container text-on-surface-muted border border-on-background/15'
                }`}
              >
                {isResolved ? <Check className="w-4 h-4" /> : <Wrench className="w-4 h-4" />}
              </div>
              <div className="min-w-0">
                <span
                  className={`font-headline font-semibold text-xs block truncate ${
                    isUnderRepair || isResolved ? 'text-on-surface' : 'text-on-surface-variant'
                  }`}
                >
                  2. Under repair
                </span>
                <span className="text-[11px] font-sans text-on-surface-variant block">
                  {isUnderRepair
                    ? 'Active maintenance'
                    : isResolved
                    ? 'Repair completed'
                    : 'Awaiting technician'}
                </span>
              </div>
            </div>

            {/* Step 3: Resolved / Operational */}
            <div
              className={`flex items-center gap-3 p-3.5 rounded-xl border transition-colors ${
                isResolved
                  ? 'bg-emerald-50/70 border-status-resolved/30'
                  : 'bg-surface-container-low border-on-background/10'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  isResolved
                    ? 'bg-status-resolved text-white'
                    : 'bg-surface-container text-on-surface-muted border border-on-background/15'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span
                  className={`font-headline font-semibold text-xs block truncate ${
                    isResolved ? 'text-status-resolved' : 'text-on-surface-variant'
                  }`}
                >
                  3. Resolved
                </span>
                <span className="text-[11px] font-sans text-on-surface-variant block">
                  {isResolved ? 'Equipment operational' : 'Pending fix'}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Top 2-Column Grid: Photo & Device Details */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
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
              <div className="absolute inset-0 bg-slate-900/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-headline font-medium gap-1.5">
                <Maximize2 className="w-4 h-4" />
                <span>Inspect full image</span>
              </div>
            </button>
          </Card>
        </div>

        {/* Right: Info & Status Workflow */}
        <div className="md:col-span-7 flex flex-col gap-6">
          <Card title="Device & location details">
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div>
                <dt className="text-xs font-medium text-on-surface-muted mb-1">
                  Device type
                </dt>
                <dd className="text-sm font-headline font-semibold text-on-surface capitalize">
                  {report.deviceType.replace('_', ' ')}
                </dd>
              </div>

              <div>
                <dt className="text-xs font-medium text-on-surface-muted mb-1">
                  Asset tag number
                </dt>
                <dd className="text-sm font-mono font-medium text-on-surface">
                  {report.deviceNumber || (
                    <span className="text-on-surface-muted font-sans italic">Missing / tag not visible</span>
                  )}
                </dd>
              </div>

              <div className="sm:col-span-2 pt-3 border-t border-on-background/10">
                <dt className="text-xs font-medium text-on-surface-muted mb-1">
                  Campus location
                </dt>
                <dd className="text-sm font-sans font-medium text-on-surface flex items-center gap-1.5 tabular-nums">
                  <MapPin className="w-4 h-4 text-primary shrink-0" />
                  <span>
                    {report.buildingName} · Room {report.roomName}
                  </span>
                </dd>
              </div>

              {report.labType && (
                <div className="sm:col-span-2 pt-3 border-t border-on-background/10">
                  <dt className="text-xs font-medium text-on-surface-muted mb-1">
                    Laboratory type
                  </dt>
                  <dd className="text-sm font-sans font-medium text-on-surface">
                    {report.labType}
                  </dd>
                </div>
              )}

              {report.rejectionReason && (
                <div className="sm:col-span-2 p-3.5 rounded-xl bg-red-50/70 border border-status-rejected/25 text-xs text-status-rejected">
                  <span className="font-headline font-semibold block mb-0.5">Rejection reason</span>
                  <span>{report.rejectionReason}</span>
                </div>
              )}
            </dl>

            {/* Status Update Control */}
            <form onSubmit={handleStatusChangeRequest} className="pt-4 border-t border-on-background/10">
              <label htmlFor="statusSelect" className="text-xs font-headline font-semibold text-on-surface block mb-2">
                Update ticket status
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-grow">
                  <select
                    id="statusSelect"
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value)}
                    className="w-full min-h-[42px] appearance-none text-[13px] font-sans pl-3.5 pr-9 py-2 rounded-lg border border-on-background/15 bg-surface-container-low text-on-surface hover:border-on-background/30 focus:bg-surface-container-lowest focus:border-primary focus:ring-2 focus:ring-primary/15 focus:outline-none transition-colors"
                  >
                    <option value="open">Open (Unassigned / Pending)</option>
                    <option value="in_progress">In Progress (Under Repair)</option>
                    <option value="resolved">Resolved (Repaired / Operational)</option>
                    <option value="rejected">Rejected (Invalid / Duplicate / Unactionable)</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-on-surface-muted pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                </div>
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
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Reporters List */}
        <div className="lg:col-span-7">
          <Card
            title={`Reporters (${report.reporters?.length || 0})`}
            subtitle="Students who have flagged this issue"
            bodyClassName="p-0"
          >
            <div className="divide-y divide-on-background/10">
              {report.reporters && report.reporters.length > 0 ? (
                report.reporters.map((rep, idx) => (
                  <div key={rep.id || idx} className="p-5 flex items-start gap-4">
                    <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-headline font-semibold text-sm shrink-0">
                      {rep.studentCode.charAt(0)}
                    </div>
                    <div className="flex-grow min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1.5">
                        <span className="font-mono font-medium text-sm text-on-surface">
                          {rep.studentCode}
                        </span>
                        <span className="text-xs font-sans text-on-surface-muted tabular-nums">
                          {new Date(rep.reportedAt).toLocaleDateString(undefined, {
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 text-xs text-on-surface-variant mb-2.5">
                        <span className="bg-surface-container px-2 py-0.5 rounded-md border border-on-background/10">
                          {rep.department}
                        </span>
                        <span className="bg-surface-container px-2 py-0.5 rounded-md border border-on-background/10">
                          {rep.stream}
                        </span>
                        {rep.labType && (
                          <span className="bg-primary/10 text-primary font-medium px-2 py-0.5 rounded-md border border-primary/20">
                            {rep.labType}
                          </span>
                        )}
                        {rep.yearSemester && (
                          <span className="bg-surface-container px-2 py-0.5 rounded-md border border-on-background/10">
                            {rep.yearSemester}
                          </span>
                        )}
                      </div>
                      {rep.notes && (
                        <div className="px-3 py-2.5 rounded-lg bg-surface-container-low border border-on-background/10 text-[13px] font-sans text-on-surface-variant">
                          &ldquo;{rep.notes}&rdquo;
                        </div>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-6 text-center text-[13px] text-on-surface-muted">
                  No reporter records attached.
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Status History Timeline */}
        <div className="lg:col-span-5">
          <Card title="Status history log" subtitle="Tracked transitions in chronological order">
            <div className="relative border-l border-on-background/15 ml-2.5 space-y-6 py-1">
              {timelineEvents.map((evt, idx) => {
                const isLatest = idx === timelineEvents.length - 1;

                return (
                  <div key={evt.id} className="relative pl-6">
                    {/* Timeline Node Dot */}
                    <div
                      className={`absolute -left-[7px] top-1 w-3.5 h-3.5 rounded-full border-2 border-surface-container-lowest ${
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
                        <span className="font-headline font-semibold text-[13px] text-on-surface">
                          {evt.title}
                        </span>
                        {isLatest && (
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-medium bg-primary/10 text-primary border border-primary/20">
                            Current
                          </span>
                        )}
                      </div>

                      <span className="text-xs font-sans text-on-surface-muted mt-0.5 tabular-nums">
                        {new Date(evt.timestamp).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>

                      <span className="text-xs font-sans text-on-surface-variant mt-0.5">
                        {evt.subtitle}
                      </span>

                      <div className="mt-2">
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
          <p className="text-[13px] font-sans text-on-surface-variant leading-relaxed">
            Please enter a rejection reason (for example, invalid report, hardware already replaced, or duplicate issue).
          </p>

          <Textarea
            label="Rejection reason"
            id="rejectionReason"
            placeholder="Explain why this report is being rejected..."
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
