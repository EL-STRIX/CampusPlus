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
    <div className="space-y-5 animate-fadeIn">
      {/* Compact Queue Summary Bar */}
      <div className="bg-surface-container-lowest px-5 py-4 rounded-2xl border border-on-background/10 shadow-subtle flex items-center justify-between gap-4">
        <div className="flex items-baseline gap-2.5">
          <span className="text-xl font-mono font-semibold text-on-background tabular-nums">
            {loading ? '—' : flaggedReports.length}
          </span>
          <span className="text-[15px] font-sans font-medium text-on-surface-variant">
            {flaggedReports.length === 1 ? 'report awaiting review' : 'reports awaiting review'}
          </span>
        </div>

        <span className="text-sm font-mono text-on-surface-muted hidden sm:inline">
          Missing asset tags
        </span>
      </div>

      {actionSuccess && (
        <div className="px-4 py-3.5 rounded-xl bg-emerald-50/70 border border-status-resolved/25 text-status-resolved text-sm font-medium flex items-center justify-between gap-3 animate-fadeIn">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-[18px] h-[18px] shrink-0" strokeWidth={1.6} />
            <span>{actionSuccess}</span>
          </span>
          <button
            type="button"
            onClick={() => setActionSuccess(null)}
            className="p-1.5 rounded-md text-status-resolved hover:bg-status-resolved/10 transition-colors"
            aria-label="Dismiss notification"
          >
            <X className="w-4 h-4" strokeWidth={1.6} />
          </button>
        </div>
      )}

      {error && (
        <div className="px-4 py-3.5 rounded-xl bg-red-50/70 border border-status-rejected/25 text-status-rejected text-sm font-medium flex items-center gap-2.5">
          <AlertTriangle className="w-[18px] h-[18px] shrink-0" strokeWidth={1.6} />
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div className="py-20 text-center text-on-surface-variant">
          <Loader2 className="w-6 h-6 animate-spin text-primary mx-auto mb-3" strokeWidth={1.6} />
          <p className="text-sm font-headline font-medium">Loading review queue</p>
        </div>
      ) : flaggedReports.length === 0 ? (
        <Card bodyClassName="py-16 text-center">
          <div className="w-12 h-12 rounded-xl bg-status-resolved/10 text-status-resolved flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-6 h-6" strokeWidth={1.6} />
          </div>
          <h3 className="font-headline font-semibold text-lg text-on-background mb-1.5">
            Review queue is clear
          </h3>
          <p className="text-[15px] font-sans text-on-surface-muted max-w-md mx-auto">
            No missing-tag reports await manual verification
          </p>
        </Card>
      ) : (
        <div className="space-y-6">
          {flaggedReports.map((report) => (
            <section
              key={report.id}
              className="bg-surface-container-lowest rounded-2xl border border-on-background/10 shadow-subtle overflow-hidden"
            >
              {/* Flagged Item Header */}
              <div className="px-6 py-4 bg-surface-container-low/50 border-b border-on-background/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <AlertTriangle className="w-[18px] h-[18px]" strokeWidth={1.6} />
                  </span>
                  <h3 className="font-headline font-semibold text-lg text-on-background capitalize">
                    {report.deviceType.replace('_', ' ')}
                  </h3>
                  <span className="text-[13px] font-mono font-medium text-on-surface-variant bg-surface-container px-2.5 py-0.5 rounded-md border border-on-background/10">
                    Missing tag
                  </span>
                </div>
                <span className="text-[15px] font-sans font-medium text-on-background tabular-nums">
                  {report.buildingName} · Room {report.roomName}
                </span>
              </div>

              {/* Split 50/50 Comparison Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-on-background/10">
                {/* Left: Incoming Unmatched Report */}
                <div className="p-6 flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-[15px] font-headline font-semibold text-primary flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                        <span>Incoming report</span>
                      </span>
                    </div>

                    <div className="flex gap-4 items-start mb-4">
                      <button
                        type="button"
                        onClick={() => setPreviewPhoto(getFullImageUrl(report.photoUrl))}
                        className="w-28 h-24 rounded-xl bg-surface-container overflow-hidden border border-on-background/10 cursor-zoom-in relative group shrink-0 focus:outline-none focus:ring-2 focus:ring-primary/30"
                        title="Expand evidence photo"
                      >
                        <img
                          src={getFullImageUrl(report.photoUrl)}
                          alt="Flagged evidence"
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                        />
                        <div className="absolute inset-0 bg-slate-900/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                          <Maximize2 className="w-4 h-4" strokeWidth={1.6} />
                        </div>
                      </button>

                      <div className="min-w-0 font-sans space-y-1.5">
                        <span className="font-headline font-semibold text-base text-on-background block capitalize truncate">
                          {report.deviceType.replace('_', ' ')}
                        </span>
                        <p className="text-sm text-on-surface-variant truncate">
                          <span className="font-mono font-semibold text-on-background">
                            {report.reporters?.[0]?.studentCode}
                          </span>{' '}
                          · {report.reporters?.[0]?.department}
                        </p>
                        {report.labType && (
                          <p className="text-sm text-on-surface-muted truncate">
                            {report.labType}
                          </p>
                        )}
                      </div>
                    </div>

                    {report.reporters?.[0]?.notes && (
                      <div className="p-3.5 rounded-xl bg-surface-container-low border border-on-background/10 text-[15px] font-sans text-on-surface-variant leading-relaxed">
                        &ldquo;{report.reporters[0].notes}&rdquo;
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-on-background/10 flex flex-wrap items-center justify-between gap-2.5">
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
                      Keep separate ticket
                    </Button>
                  </div>
                </div>

                {/* Right: Candidate Matches in Same Room */}
                <div className="p-6 bg-surface-container-low/35 flex flex-col justify-between gap-4">
                  <div className="flex flex-col h-full">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-[15px] font-headline font-semibold text-on-background flex items-center gap-2">
                        <Target className="w-4 h-4 text-primary shrink-0" strokeWidth={1.6} />
                        <span>
                          Room {report.roomName} matches{' '}
                          <span className="font-mono text-on-surface-muted tabular-nums">
                            ({report.suggestedMatches?.length || 0})
                          </span>
                        </span>
                      </span>
                    </div>

                    {report.suggestedMatches && report.suggestedMatches.length > 0 ? (
                      <div className="space-y-3.5">
                        {report.suggestedMatches.map((candidate) => (
                          <div
                            key={candidate.id}
                            className="bg-surface-container-lowest p-4 rounded-xl border border-on-background/10 hover:border-primary/40 transition-colors space-y-3.5"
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
                                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                                />
                              </button>

                              <div className="min-w-0 font-sans space-y-1 flex-1">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="font-headline font-semibold text-base text-on-background block capitalize truncate">
                                    {candidate.deviceType.replace('_', ' ')}
                                  </span>
                                  <Badge status={candidate.status} />
                                </div>
                                <p className="text-sm text-on-surface-variant">
                                  Tag:{' '}
                                  <strong className="font-mono font-semibold text-on-background tabular-nums">
                                    {candidate.deviceNumber || 'N/A'}
                                  </strong>
                                </p>
                                <p className="text-sm text-on-surface-muted tabular-nums">
                                  {candidate.reportCount}{' '}
                                  {candidate.reportCount === 1 ? 'report' : 'reports'}
                                </p>
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center justify-end gap-2 pt-3 border-t border-on-background/10">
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
                                icon={<ArrowRight className="w-4 h-4" strokeWidth={1.6} />}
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
                      <div className="p-8 rounded-xl bg-surface-container-lowest text-center text-[15px] text-on-surface-muted border border-on-background/10 my-auto">
                        No open tickets in Room {report.roomName}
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
          <p className="text-[15px] font-sans text-on-surface-variant leading-relaxed">
            Merge this report into the selected ticket? Student submissions and evidence notes will transfer to the primary ticket.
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
              Confirm merge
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
          <div className="space-y-5 text-sm font-sans">
            {/* Header / Summary */}
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between pb-4 border-b border-on-background/10">
              <div className="flex items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => setPreviewPhoto(getFullImageUrl(detailModalReport.photoUrl))}
                  className="w-16 h-16 rounded-lg bg-surface-container overflow-hidden border border-on-background/10 cursor-zoom-in shrink-0"
                  title="Expand photo"
                >
                  <img
                    src={getFullImageUrl(detailModalReport.photoUrl)}
                    alt="Evidence"
                    className="w-full h-full object-cover"
                  />
                </button>
                <div>
                  <h4 className="font-headline font-semibold text-base text-on-background capitalize">
                    {detailModalReport.deviceType?.replace('_', ' ')}
                  </h4>
                  <span className="font-mono text-sm text-on-surface-muted">
                    Tag: {detailModalReport.deviceNumber || 'Missing'}
                  </span>
                </div>
              </div>
              <Badge status={detailModalReport.status || 'open'} />
            </div>

            {/* Location & Context Grid */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-surface-container-low border border-on-background/10">
              <div>
                <dt className="text-[13px] font-medium text-on-surface-muted">
                  Location
                </dt>
                <dd className="text-[15px] font-medium text-on-background mt-0.5 tabular-nums">
                  {detailModalReport.buildingName} · Room {detailModalReport.roomName}
                </dd>
              </div>
              <div>
                <dt className="text-[13px] font-medium text-on-surface-muted">
                  Laboratory
                </dt>
                <dd className="text-[15px] font-medium text-on-background mt-0.5 truncate">
                  {detailModalReport.labType || 'General Lab'}
                </dd>
              </div>
              <div>
                <dt className="text-[13px] font-medium text-on-surface-muted">
                  Submissions
                </dt>
                <dd className="text-[15px] font-semibold text-primary mt-0.5 tabular-nums">
                  {detailModalReport.reportCount || 1}{' '}
                  {detailModalReport.reportCount === 1 ? 'submission' : 'submissions'}
                </dd>
              </div>
              <div>
                <dt className="text-[13px] font-medium text-on-surface-muted">
                  Logged at
                </dt>
                <dd className="text-[15px] font-medium text-on-background mt-0.5 tabular-nums">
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
                <span className="text-sm font-headline font-semibold text-on-background block tabular-nums">
                  Student submissions ({detailModalReport.reporters.length})
                </span>
                <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
                  {detailModalReport.reporters.map((rep, idx) => (
                    <div key={rep.id || idx} className="p-3.5 rounded-lg bg-surface-container-lowest border border-on-background/10 space-y-1.5">
                      <div className="flex justify-between items-center text-sm gap-2">
                        <span className="font-mono font-semibold text-on-background">
                          {rep.studentCode}
                        </span>
                        <span className="text-on-surface-muted">
                          {rep.department} {rep.yearSemester ? `· ${rep.yearSemester}` : ''}
                        </span>
                      </div>
                      {rep.notes && (
                        <p className="text-sm text-on-surface-variant bg-surface-container-low px-3 py-2 rounded-md border border-on-background/5">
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
                className="text-sm font-headline font-semibold text-primary hover:underline inline-flex items-center gap-1.5"
              >
                <span>Open full ticket page</span>
                <ExternalLink className="w-4 h-4" strokeWidth={1.6} />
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
              className="max-h-[70vh] w-auto object-contain rounded-xl border border-on-background/10"
            />
          </div>
        )}
      </Modal>
    </div>
  );
}
