import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Inbox,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ChevronRight,
  Eye,
  Loader2,
  Maximize2,
} from 'lucide-react';
import { getDashboardSummary, getReports } from '../api/admin';
import Badge from '../components/Badge';
import Card from '../components/Card';
import Modal from '../components/Modal';

export default function DashboardPage() {
  const navigate = useNavigate();
  const [summary, setSummary] = useState({
    open: 0,
    inProgress: 0,
    resolved: 0,
    rejected: 0,
    needsReview: 0,
    totalToday: 0,
  });
  const [topReports, setTopReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [previewPhoto, setPreviewPhoto] = useState(null);

  const apiBase = import.meta.env.VITE_API_BASE_URL
    ? import.meta.env.VITE_API_BASE_URL.replace('/api/v1', '')
    : 'http://localhost:5000';

  useEffect(() => {
    async function loadDashboardData() {
      try {
        setLoading(true);
        setError(null);
        const [summaryData, reportsData] = await Promise.all([
          getDashboardSummary(),
          getReports({ sortBy: 'createdAt', sortOrder: 'desc', limit: 10, status: 'open' }),
        ]);
        setSummary(summaryData);
        setTopReports(reportsData.reports || []);
      } catch (err) {
        setError(err.message || 'Failed to load dashboard data.');
      } finally {
        setLoading(false);
      }
    }
    loadDashboardData();
  }, []);

  const getFullImageUrl = (url) => {
    if (!url) return '';
    if (url.startsWith('http://') || url.startsWith('https://')) return url;
    return `${apiBase}${url}`;
  };

  const statTiles = [
    {
      label: 'Open',
      value: summary.open,
      hint: 'Awaiting dispatch',
      dotColor: 'bg-status-open',
      icon: Inbox,
      iconColor: 'text-status-open',
      to: '/reports?status=open',
    },
    {
      label: 'In progress',
      value: summary.inProgress,
      hint: 'Technician active',
      dotColor: 'bg-status-in-progress',
      icon: Clock,
      iconColor: 'text-status-in-progress',
      to: '/reports?status=in_progress',
    },
    {
      label: 'Resolved',
      value: summary.resolved,
      hint: 'Repairs completed',
      dotColor: 'bg-status-resolved',
      icon: CheckCircle2,
      iconColor: 'text-status-resolved',
      to: '/reports?status=resolved',
    },
    {
      label: 'Rejected',
      value: summary.rejected,
      hint: 'Closed / declined',
      dotColor: 'bg-status-rejected',
      icon: XCircle,
      iconColor: 'text-status-rejected',
      to: '/reports?status=rejected',
    },
    {
      label: 'Needs review',
      value: summary.needsReview,
      hint: 'Tag verification',
      dotColor: 'bg-primary',
      icon: AlertTriangle,
      iconColor: 'text-primary',
      to: '/needs-review',
      highlight: true,
    },
  ];

  const totalPipeline = summary.open + summary.inProgress + summary.resolved + summary.rejected;

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-headline font-semibold text-on-background tracking-tight">
            Facilities overview
          </h2>
          <p className="text-sm font-sans text-on-surface-variant mt-1">
            Campus hardware ticket counts, active queue, and deduplication alerts.
          </p>
        </div>

        <Link
          to="/needs-review"
          className="inline-flex items-center gap-2 px-3.5 min-h-[38px] rounded-lg bg-surface-container-lowest border border-on-background/15 text-on-background font-headline font-medium text-xs hover:border-primary hover:text-primary transition-colors shadow-subtle w-fit"
        >
          <AlertTriangle className="w-3.5 h-3.5 text-primary" strokeWidth={1.75} aria-hidden="true" />
          <span>Needs review</span>
          <span className="font-mono text-[11px] font-semibold tabular-nums px-1.5 py-0.5 rounded bg-primary/10 text-primary">
            {summary.needsReview}
          </span>
        </Link>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-50 border border-status-rejected/25 text-status-rejected text-sm font-medium">
          {error}
        </div>
      )}

      {/* Summary Metric Strip */}
      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {statTiles.map((tile) => {
          const Icon = tile.icon;
          return (
            <button
              key={tile.label}
              type="button"
              onClick={() => navigate(tile.to)}
              className={`text-left bg-surface-container-lowest rounded-2xl p-5 border transition-[border-color,box-shadow] duration-150 shadow-subtle hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
                tile.highlight
                  ? 'border-primary/25 hover:border-primary/60'
                  : 'border-on-background/10 hover:border-primary/40'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-headline font-medium text-on-surface-variant">
                  <span className={`w-1.5 h-1.5 rounded-full ${tile.dotColor}`} />
                  <span>{tile.label}</span>
                </span>
                <Icon className={`w-4 h-4 shrink-0 ${tile.iconColor}`} strokeWidth={1.75} aria-hidden="true" />
              </div>

              <div className="text-3xl font-mono font-semibold text-on-background tabular-nums tracking-tight">
                {loading ? '—' : tile.value}
              </div>

              <span className="text-xs text-on-surface-muted mt-1.5 block">
                {tile.hint}
              </span>
            </button>
          );
        })}
      </section>

      {/* Live Queue Distribution Bar */}
      {!loading && totalPipeline > 0 && (
        <div className="bg-surface-container-lowest rounded-2xl border border-on-background/10 shadow-subtle px-5 py-4">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 text-xs">
            <span className="font-headline font-semibold text-on-background">
              Ticket distribution
            </span>
            <span className="font-mono text-on-surface-muted tabular-nums">
              {totalPipeline} total tracked
            </span>
          </div>
          <div className="h-2 w-full rounded-full overflow-hidden bg-surface-container flex">
            {summary.open > 0 && (
              <div
                style={{ width: `${(summary.open / totalPipeline) * 100}%` }}
                className="bg-status-open h-full"
                title={`Open: ${summary.open}`}
              />
            )}
            {summary.inProgress > 0 && (
              <div
                style={{ width: `${(summary.inProgress / totalPipeline) * 100}%` }}
                className="bg-status-in-progress h-full"
                title={`In progress: ${summary.inProgress}`}
              />
            )}
            {summary.resolved > 0 && (
              <div
                style={{ width: `${(summary.resolved / totalPipeline) * 100}%` }}
                className="bg-status-resolved h-full"
                title={`Resolved: ${summary.resolved}`}
              />
            )}
            {summary.rejected > 0 && (
              <div
                style={{ width: `${(summary.rejected / totalPipeline) * 100}%` }}
                className="bg-status-rejected h-full"
                title={`Rejected: ${summary.rejected}`}
              />
            )}
          </div>
        </div>
      )}

      {/* Active Open Reports Table */}
      <Card
        title="Active open reports"
        subtitle="Latest hardware complaints awaiting technician dispatch"
        action={
          <Link
            to="/reports"
            className="text-xs font-headline font-medium text-primary hover:underline inline-flex items-center gap-1"
          >
            <span>View all reports</span>
            <ChevronRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        }
        bodyClassName="p-0"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low/70 border-b border-on-background/10 text-xs font-headline font-medium text-on-surface-muted">
                <th className="py-3 px-6">Photo</th>
                <th className="py-3 px-6">Equipment</th>
                <th className="py-3 px-6">Location</th>
                <th className="py-3 px-6">Reports</th>
                <th className="py-3 px-6">Status</th>
                <th className="py-3 px-6">Logged</th>
                <th className="py-3 px-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-on-background/10 text-sm font-sans text-on-background">
              {loading ? (
                <tr>
                  <td colSpan="7" className="py-12 text-center text-on-surface-muted text-xs">
                    <Loader2 className="w-5 h-5 animate-spin text-primary mx-auto mb-2" strokeWidth={1.75} />
                    <p>Loading priority reports</p>
                  </td>
                </tr>
              ) : topReports.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-12 text-center text-on-surface-variant text-sm">
                    No open reports in the queue. All campus equipment is operational.
                  </td>
                </tr>
              ) : (
                topReports.map((report) => (
                  <tr
                    key={report.id}
                    className="hover:bg-surface-container-low/60 transition-colors cursor-pointer"
                    onClick={() => navigate(`/reports/${report.id}`)}
                  >
                    <td className="py-3.5 px-6" onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        onClick={() => setPreviewPhoto(getFullImageUrl(report.photoUrl))}
                        className="relative w-12 h-12 rounded-lg bg-surface-container overflow-hidden border border-on-background/10 group block cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                        aria-label={`Enlarge ${report.deviceType} evidence photo`}
                      >
                        <img
                          src={getFullImageUrl(report.photoUrl)}
                          alt="Device preview"
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                        />
                        <span className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                          <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                        </span>
                      </button>
                    </td>
                    <td className="py-3.5 px-6">
                      <span className="font-headline font-semibold text-sm text-on-background capitalize block leading-snug">
                        {report.deviceType.replace('_', ' ')}
                      </span>
                      {report.deviceNumber && (
                        <span className="font-mono text-xs text-on-surface-muted tabular-nums">
                          {report.deviceNumber}
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-6 text-xs">
                      <span className="font-medium text-on-background block">{report.buildingName}</span>
                      <span className="text-on-surface-muted tabular-nums">Room {report.roomName}</span>
                    </td>
                    <td className="py-3.5 px-6">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-mono font-medium tabular-nums ${
                          report.reportCount > 1
                            ? 'bg-red-50 text-status-rejected border border-status-rejected/25'
                            : 'bg-surface-container text-on-surface-variant'
                        }`}
                      >
                        {report.reportCount} {report.reportCount === 1 ? 'report' : 'reports'}
                      </span>
                    </td>
                    <td className="py-3.5 px-6">
                      <Badge status={report.status} />
                    </td>
                    <td className="py-3.5 px-6 text-xs font-mono tabular-nums text-on-surface-muted whitespace-nowrap">
                      {new Date(report.createdAt).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>
                    <td className="py-3.5 px-6 text-right">
                      <Link
                        to={`/reports/${report.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className="min-w-[34px] min-h-[34px] inline-flex items-center justify-center rounded-lg text-on-surface-variant hover:text-primary hover:bg-primary/10 transition-colors"
                        title="View report details"
                        aria-label="View report details"
                      >
                        <Eye className="w-4 h-4" strokeWidth={1.75} />
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Photo Preview Modal */}
      <Modal
        isOpen={Boolean(previewPhoto)}
        onClose={() => setPreviewPhoto(null)}
        title="Evidence photo"
        maxWidth="max-w-2xl"
      >
        {previewPhoto && (
          <div className="flex flex-col items-center">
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
