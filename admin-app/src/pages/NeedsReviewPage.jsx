import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Maximize2,
  Target,
  X,
} from 'lucide-react';
import { getNeedsReviewReports, mergeReport, keepReportSeparate } from '../api/admin';
import Badge from '../components/Badge';
import Card from '../components/Card';
import Button from '../components/Button';
import Modal from '../components/Modal';

export default function NeedsReviewPage() {
  const [flaggedReports, setFlaggedReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionSuccess, setActionSuccess] = useState(null);

  // Merge modal state
  const [selectedFlagged, setSelectedFlagged] = useState(null);
  const [selectedTargetId, setSelectedTargetId] = useState('');
  const [processingAction, setProcessingAction] = useState(false);
  const [previewPhoto, setPreviewPhoto] = useState(null);
  const [detailModalReport, setDetailModalReport] = useState(null);

  const apiBase = import.meta.env.VITE_API_BASE_URL
    ? import.meta.env.VITE_API_BASE_URL.replace('/api/v1', '')
    : 'http://localhost:5000';

  const getFullImageUrl = (url) => {
    if (!url) return '';
    if (url.startsWith('http://') || url.startsWith('https://')) return url;
    return `${apiBase}${url}`;
  };

  const loadQueue = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getNeedsReviewReports();
      setFlaggedReports(data || []);
    } catch (err) {
      setError(err.message || 'Failed to load review queue.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadQueue();
  }, [loadQueue]);

  // Handle Keep Separate action
  const handleKeepSeparate = async (reportId) => {
    try {
      setProcessingAction(true);
      setActionSuccess(null);
      await keepReportSeparate(reportId);
      setActionSuccess('Report kept as a separate independent ticket.');
      await loadQueue();
    } catch (err) {
      setError(err.message || 'Failed to update report.');
    } finally {
      setProcessingAction(false);
    }
  };

  // Handle Merge confirmation
  const handleConfirmMerge = async () => {
    if (!selectedFlagged || !selectedTargetId) {
      return;
    }

    try {
      setProcessingAction(true);
      setActionSuccess(null);
      await mergeReport(selectedFlagged.id, selectedTargetId);
      setSelectedFlagged(null);
      setSelectedTargetId('');
      setActionSuccess('Reports successfully merged into single master ticket.');
      await loadQueue();
    } catch (err) {
      setError(err.message || 'Failed to merge reports.');
    } finally {
      setProcessingAction(false);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-1">
        <div>
          <div className="flex items-center gap-3 flex-wrap">
            <h2 className="text-2xl font-headline font-semibold text-on-surface tracking-tight">
              Needs review queue
            </h2>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-mono font-medium tabular-nums bg-primary/10 text-primary border border-primary/20">
              {flaggedReports.length} flagged
            </span>
          </div>
          <p className="text-[14px] font-sans text-on-surface-variant mt-1">
            Reports without asset tags awaiting manual comparison against open tickets in the same room.
          </p>
        </div>
      </div>

      {actionSuccess && (
        <div className="px-4 py-3 rounded-xl bg-emerald-50/70 border border-status-resolved/25 text-status-resolved text-[13px] font-medium flex items-center justify-between gap-3 animate-fadeIn">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{actionSuccess}</span>
          </span>
          <button
            type="button"
            onClick={() => setActionSuccess(null)}
            className="p-1 rounded-md text-status-resolved hover:bg-status-resolved/10 transition-colors"
            aria-label="Dismiss notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {error && (
        <div className="px-4 py-3 rounded-xl bg-red-50/70 border border-status-rejected/25 text-status-rejected text-[13px] font-medium flex items-center gap-2.5">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div className="py-20 text-center text-on-surface-variant">
          <Loader2 className="w-6 h-6 animate-spin text-primary mx-auto mb-3" />
          <p className="text-[13px] font-headline font-medium">Loading review queue...</p>
        </div>
      ) : flaggedReports.length === 0 ? (
        <Card bodyClassName="py-16 text-center">
          <div className="w-12 h-12 rounded-xl bg-status-resolved/10 text-status-resolved flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h3 className="font-headline font-semibold text-base text-on-surface mb-1.5">
            Review queue is clear
          </h3>
          <p className="text-[13px] font-sans text-on-surface-muted max-w-md mx-auto">
            No equipment reports currently require manual deduplication review.
          </p>
        </Card>
      ) : (
        <div className="space-y-6">
          {flaggedReports.map((report) => (
            <section
              key={report.id}
              className="bg-surface-container-lowest rounded-2xl border border-on-background/10 p-6 shadow-card space-y-5"
            >
              {/* Flagged Item Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-on-background/10">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <AlertTriangle className="w-4 h-4" />
                  </span>
                  <h3 className="font-headline font-semibold text-base text-on-surface">
                    Flagged fault:{' '}
                    <span className="capitalize">{report.deviceType.replace('_', ' ')}</span>
                  </h3>
                  <span className="text-[11px] font-mono text-on-surface-muted bg-surface-container px-2 py-0.5 rounded-md border border-on-background/5">
                    Tag: missing / illegible
                  </span>
                </div>
                <span className="text-[13px] font-sans text-on-surface-variant tabular-nums">
                  {report.buildingName} · Room{' '}
                  <strong className="font-semibold text-on-surface">{report.roomName}</strong>
                </span>
              </div>

              {/* Side-by-Side 50/50 Comparison Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
                {/* Left: Flagged / Incoming Unmatched Report */}
                <div className="bg-surface-container-low p-5 rounded-xl border border-on-background/10 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between pb-3 mb-4 border-b border-on-background/10">
                      <span className="text-[12px] font-headline font-semibold text-primary flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        Incoming unmatched report
                      </span>
                      <span className="text-[11px] font-mono text-on-surface-muted bg-surface-container-lowest px-2 py-0.5 rounded-md border border-on-background/10">
                        Pending review
                      </span>
                    </div>

                    <div className="flex gap-4 items-start mb-4">
                      <button
                        type="button"
                        onClick={() => setPreviewPhoto(getFullImageUrl(report.photoUrl))}
                        className="w-28 h-24 rounded-lg bg-surface-container overflow-hidden border border-on-background/10 cursor-zoom-in relative group shrink-0 focus:outline-none focus:ring-2 focus:ring-primary/30"
                        title="Expand evidence photo"
                      >
                        <img
                          src={getFullImageUrl(report.photoUrl)}
                          alt="Flagged evidence"
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                        />
                        <div className="absolute inset-0 bg-slate-900/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                          <Maximize2 className="w-4 h-4" />
                        </div>
                      </button>

                      <div className="min-w-0 text-[13px] font-sans space-y-1.5">
                        <span className="font-headline font-semibold text-sm text-on-surface block capitalize truncate">
                          {report.deviceType.replace('_', ' ')}
                        </span>
                        <p className="text-on-surface-variant truncate">
                          <span className="text-on-surface-muted">Reporter:</span>{' '}
                          <span className="font-mono text-xs text-on-surface">
                            {report.reporters?.[0]?.studentCode}
                          </span>{' '}
                          ({report.reporters?.[0]?.department})
                        </p>
                        {report.labType && (
                          <p className="text-on-surface-variant truncate">
                            <span className="text-on-surface-muted">Lab:</span> {report.labType}
                          </p>
                        )}
                      </div>
                    </div>

                    {report.reporters?.[0]?.notes && (
                      <div className="p-3 rounded-lg bg-surface-container-lowest border border-on-background/10 text-[13px] font-sans text-on-surface-variant leading-relaxed">
                        &ldquo;{report.reporters[0].notes}&rdquo;
                      </div>
                    )}
                  </div>

                  <div className="pt-4 mt-4 border-t border-on-background/10 flex flex-wrap items-center justify-between gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setDetailModalReport(report)}
                    >
                      View details
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleKeepSeparate(report.id)}
                      disabled={processingAction}
                    >
                      Keep as separate ticket
                    </Button>
                  </div>
                </div>

                {/* Right: Suggested Candidate Matches */}
                <div className="bg-surface-container-low p-5 rounded-xl border border-on-background/10 flex flex-col justify-between h-full">
                  <div className="flex flex-col h-full">
                    <div className="flex items-center justify-between pb-3 mb-4 border-b border-on-background/10">
                      <span className="text-[12px] font-headline font-semibold text-on-surface flex items-center gap-1.5">
                        <Target className="w-3.5 h-3.5 text-primary" />
                        <span>
                          Candidate matches in same room{' '}
                          <span className="font-mono text-on-surface-muted tabular-nums">
                            ({report.suggestedMatches?.length || 0})
                          </span>
                        </span>
                      </span>
                      <span className="text-[12px] font-sans text-on-surface-muted tabular-nums">
                        Room <strong className="font-semibold text-on-surface">{report.roomName}</strong>
                      </span>
                    </div>

                    {report.suggestedMatches && report.suggestedMatches.length > 0 ? (
                      <div className="space-y-3">
                        {report.suggestedMatches.map((candidate) => (
                          <div
                            key={candidate.id}
                            className="bg-surface-container-lowest p-4 rounded-xl border border-on-background/10 hover:border-primary/40 transition-colors space-y-3"
                          >
                            <div className="flex gap-3.5 items-start">
                              <button
                                type="button"
                                onClick={() => setPreviewPhoto(getFullImageUrl(candidate.photoUrl))}
                                className="w-20 h-20 rounded-lg bg-surface-container overflow-hidden border border-on-background/10 cursor-zoom-in relative group shrink-0 focus:outline-none focus:ring-2 focus:ring-primary/30"
                                title="Expand candidate photo"
                              >
                                <img
                                  src={getFullImageUrl(candidate.photoUrl)}
                                  alt="Candidate evidence"
                                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                                />
                              </button>

                              <div className="min-w-0 text-[13px] font-sans space-y-1 flex-1">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="font-headline font-semibold text-sm text-on-surface block capitalize truncate">
                                    {candidate.deviceType.replace('_', ' ')}
                                  </span>
                                  <Badge status={candidate.status} />
                                </div>
                                <p className="text-on-surface-variant">
                                  Asset tag:{' '}
                                  <strong className="font-mono text-xs font-medium text-on-surface">
                                    {candidate.deviceNumber || 'N/A'}
                                  </strong>
                                </p>
                                <p className="text-xs text-on-surface-muted tabular-nums">
                                  {candidate.reportCount} existing student{' '}
                                  {candidate.reportCount === 1 ? 'report' : 'reports'}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center justify-end gap-2 pt-3 border-t border-on-background/10">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setDetailModalReport(candidate)}
                              >
                                View details
                              </Button>
                              <Button
                                variant="primary"
                                size="sm"
                                icon={<ArrowRight className="w-3.5 h-3.5" />}
                                onClick={() => {
                                  setSelectedFlagged(report);
                                  setSelectedTargetId(candidate.id);
                                }}
                                disabled={processingAction}
                              >
                                Merge into ticket
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="p-8 rounded-xl bg-surface-container-lowest text-center text-[13px] text-on-surface-muted border border-on-background/10 my-auto">
                        No open tickets found in Room {report.roomName}. Keep this report as a separate ticket.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>
      )}

      {/* Merge Confirmation Modal */}
      <Modal
        isOpen={Boolean(selectedFlagged && selectedTargetId)}
        onClose={() => {
          setSelectedFlagged(null);
          setSelectedTargetId('');
        }}
        title="Confirm report merge"
      >
        <div className="space-y-4">
          <p className="text-[13px] font-sans text-on-surface-variant leading-relaxed">
            Merge this report into the selected ticket? Student reporter records and evidence notes will be attached to the primary ticket.
          </p>

          <div className="flex justify-end gap-2 pt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSelectedFlagged(null);
                setSelectedTargetId('');
              }}
              disabled={processingAction}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={handleConfirmMerge}
              loading={processingAction}
            >
              Confirm & merge
            </Button>
          </div>
        </div>
      </Modal>

      {/* Detailed Report Inspector Modal */}
      <Modal
        isOpen={Boolean(detailModalReport)}
        onClose={() => setDetailModalReport(null)}
        title={detailModalReport ? `Ticket details: ${detailModalReport.deviceType?.replace('_', ' ')}` : 'Ticket details'}
        maxWidth="max-w-2xl"
      >
        {detailModalReport && (
          <div className="space-y-5 text-[13px] font-sans">
            {/* Header / Summary */}
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between pb-4 border-b border-on-background/10">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setPreviewPhoto(getFullImageUrl(detailModalReport.photoUrl))}
                  className="w-14 h-14 rounded-lg bg-surface-container overflow-hidden border border-on-background/10 cursor-zoom-in shrink-0"
                  title="Expand photo"
                >
                  <img
                    src={getFullImageUrl(detailModalReport.photoUrl)}
                    alt="Evidence"
                    className="w-full h-full object-cover"
                  />
                </button>
                <div>
                  <h4 className="font-headline font-semibold text-sm text-on-surface capitalize">
                    {detailModalReport.deviceType?.replace('_', ' ')}
                  </h4>
                  <span className="font-mono text-xs text-on-surface-muted">
                    Asset tag: {detailModalReport.deviceNumber || 'N/A (missing)'}
                  </span>
                </div>
              </div>
              <Badge status={detailModalReport.status || 'open'} />
            </div>

            {/* Location & Context Grid */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl bg-surface-container-low border border-on-background/10">
              <div>
                <dt className="text-xs font-medium text-on-surface-muted">
                  Campus location
                </dt>
                <dd className="font-medium text-on-surface mt-0.5 tabular-nums">
                  {detailModalReport.buildingName} · Room {detailModalReport.roomName}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-on-surface-muted">
                  Laboratory domain
                </dt>
                <dd className="font-medium text-on-surface mt-0.5 truncate">
                  {detailModalReport.labType || 'General Lab'}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-on-surface-muted">
                  Total submissions
                </dt>
                <dd className="font-semibold text-primary mt-0.5 tabular-nums">
                  {detailModalReport.reportCount || 1} student{' '}
                  {detailModalReport.reportCount === 1 ? 'submission' : 'submissions'}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-on-surface-muted">
                  Logged at
                </dt>
                <dd className="font-medium text-on-surface mt-0.5 tabular-nums">
                  {detailModalReport.createdAt ? new Date(detailModalReport.createdAt).toLocaleDateString(undefined, {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  }) : 'Recently'}
                </dd>
              </div>
            </dl>

            {/* Reporter Information & Student Notes */}
            {detailModalReport.reporters && detailModalReport.reporters.length > 0 && (
              <div className="space-y-3">
                <span className="text-xs font-headline font-semibold text-on-surface block tabular-nums">
                  Attached student submissions ({detailModalReport.reporters.length})
                </span>
                <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
                  {detailModalReport.reporters.map((rep, idx) => (
                    <div key={rep.id || idx} className="p-3 rounded-lg bg-surface-container-lowest border border-on-background/10 space-y-1.5">
                      <div className="flex justify-between items-center text-xs gap-2">
                        <span className="font-mono font-medium text-on-surface">
                          {rep.studentCode}
                        </span>
                        <span className="text-on-surface-muted">
                          {rep.department} {rep.yearSemester ? `· ${rep.yearSemester}` : ''}
                        </span>
                      </div>
                      {rep.notes && (
                        <p className="text-xs text-on-surface-variant bg-surface-container-low px-2.5 py-2 rounded-md border border-on-background/5">
                          &ldquo;{rep.notes}&rdquo;
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Footer Action Link */}
            <div className="flex justify-between items-center pt-3 border-t border-on-background/10">
              <Link
                to={`/reports/${detailModalReport.id}`}
                target="_blank"
                className="text-xs font-headline font-medium text-primary hover:underline inline-flex items-center gap-1.5"
              >
                <span>Open full ticket page</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setDetailModalReport(null)}
              >
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Photo Preview Modal */}
      <Modal
        isOpen={Boolean(previewPhoto)}
        onClose={() => setPreviewPhoto(null)}
        title="Evidence photo"
        maxWidth="max-w-2xl"
      >
        {previewPhoto && (
          <div className="flex justify-center">
            <img
              src={previewPhoto}
              alt="Full evidence"
              className="max-h-[70vh] w-auto object-contain rounded-lg border border-on-background/10"
            />
          </div>
        )}
      </Modal>
    </div>
  );
}
