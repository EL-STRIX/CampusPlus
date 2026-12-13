import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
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
      to: '/reports?status=open',
    },
    {
      label: 'In progress',
      value: summary.inProgress,
      hint: 'Technician active',
      dotColor: 'bg-status-in-progress',
      to: '/reports?status=in_progress',
    },
    {
      label: 'Resolved',
      value: summary.resolved,
      hint: 'Repairs completed',
      dotColor: 'bg-status-resolved',
      to: '/reports?status=resolved',
    },
    {
      label: 'Rejected',
      value: summary.rejected,
      hint: 'Closed / declined',
      dotColor: 'bg-status-rejected',
      to: '/reports?status=rejected',
    },
  ];

  const totalPipeline = summary.open + summary.inProgress + summary.resolved + summary.rejected;
  const pct = (value) => (totalPipeline > 0 ? Math.round((value / totalPipeline) * 100) : 0);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-[28px] font-headline font-semibold text-on-background tracking-tight">
            Facilities overview
          </h2>
          <p className="text-[15px] font-sans text-on-surface-variant mt-1">
            Campus equipment ticket pipeline, dispatch queue, and manual verification workload
          </p>
        </div>

        <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-lg bg-surface-container-lowest border border-on-background/10 text-sm text-on-surface-variant w-fit">
          <span>Logged today</span>
          <span className="font-mono text-base font-semibold text-on-background tabular-nums">
            {loading ? '—' : summary.totalToday}
          </span>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-50/70 border border-status-rejected/25 text-status-rejected text-sm font-medium">
          {error}
        </div>
      )}

      {/* Unified 4-Column Status Ledger */}
      <section
        aria-label="Ticket status counts"
        className="bg-surface-container-lowest rounded-2xl border border-on-background/10 shadow-subtle grid grid-cols-2 lg:grid-cols-4 overflow-hidden"
      >
        {statTiles.map((tile, idx) => (
          <button
            key={tile.label}
            type="button"
            onClick={() => navigate(tile.to)}
            className={`group text-left p-6 transition-colors hover:bg-surface-container-low/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/40 ${
              idx % 2 === 1 ? 'border-l border-on-background/10' : ''
            } ${
              idx === 2 ? 'lg:border-l border-on-background/10' : ''
            } ${idx >= 2 ? 'border-t border-on-background/10 lg:border-t-0' : ''}`}
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-2 text-sm font-headline font-semibold text-on-surface group-hover:text-primary transition-colors">
                <span className={`w-2 h-2 rounded-full ${tile.dotColor}`} aria-hidden="true" />
                <span>{tile.label}</span>
              </span>
              <ChevronRight
                className="w-4 h-4 text-on-surface-muted opacity-0 group-hover:opacity-100 transition-opacity"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </div>

            <div className="text-3xl sm:text-4xl font-mono font-semibold text-on-background tabular-nums tracking-tight">
              {loading ? '—' : tile.value}
            </div>

            <span className="text-[13px] text-on-surface-muted mt-1.5 block">
              {tile.hint}
            </span>
          </button>
        ))}
      </section>

      {/* Asymmetric Breakdown & Review Focus Strip */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Left 8 cols: Pipeline Distribution Chart */}
        <div className="lg:col-span-8 bg-surface-container-lowest rounded-2xl border border-on-background/10 shadow-subtle p-6 flex flex-col justify-between">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
            <div>
              <h3 className="font-headline font-semibold text-base text-on-background">
                Ticket distribution
              </h3>
              <p className="text-[13px] text-on-surface-muted mt-0.5">
                Share of campus faults across lifecycle stages
              </p>
            </div>
            <span className="font-mono text-sm text-on-surface-variant tabular-nums">
              {loading ? '—' : `${totalPipeline} total`}
            </span>
          </div>

          <div className="h-3.5 w-full rounded-md overflow-hidden bg-surface-container flex gap-0.5">
            {!loading && totalPipeline > 0 ? (
              <>
                {summary.open > 0 && (
                  <div
                    style={{ width: `${(summary.open / totalPipeline) * 100}%` }}
                    className="bg-status-open h-full first:rounded-l-md last:rounded-r-md"
                    title={`Open: ${summary.open}`}
                  />
                )}
                {summary.inProgress > 0 && (
                  <div
                    style={{ width: `${(summary.inProgress / totalPipeline) * 100}%` }}
                    className="bg-status-in-progress h-full first:rounded-l-md last:rounded-r-md"
                    title={`In progress: ${summary.inProgress}`}
                  />
                )}
                {summary.resolved > 0 && (
                  <div
                    style={{ width: `${(summary.resolved / totalPipeline) * 100}%` }}
                    className="bg-status-resolved h-full first:rounded-l-md last:rounded-r-md"
                    title={`Resolved: ${summary.resolved}`}
                  />
                )}
                {summary.rejected > 0 && (
                  <div
                    style={{ width: `${(summary.rejected / totalPipeline) * 100}%` }}
                    className="bg-status-rejected h-full first:rounded-l-md last:rounded-r-md"
                    title={`Rejected: ${summary.rejected}`}
                  />
                )}
              </>
            ) : null}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 mt-4 border-t border-on-background/10">
            {statTiles.map((tile) => (
              <div key={tile.label} className="flex items-center justify-between gap-2 text-sm">
                <span className="inline-flex items-center gap-2 text-on-surface-variant truncate">
                  <span className={`w-2.5 h-2.5 rounded-sm shrink-0 ${tile.dotColor}`} aria-hidden="true" />
                  <span className="truncate">{tile.label}</span>
                </span>
                <span className="font-mono font-semibold text-on-background tabular-nums shrink-0">
                  {loading ? '—' : `${pct(tile.value)}%`}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right 4 cols: Deduplication Review Focus Panel */}
        <Link
          to="/needs-review"
          className={`lg:col-span-4 rounded-2xl p-6 border flex flex-col justify-between transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
            summary.needsReview > 0
              ? 'bg-primary/[0.04] border-primary/25 hover:border-primary/50'
              : 'bg-surface-container-lowest border-on-background/10 hover:border-primary/40 shadow-subtle'
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-base font-headline font-semibold text-primary block">
                Needs review
              </span>
              <p className="text-sm text-on-surface-variant mt-1 leading-relaxed">
                Missing asset tags requiring manual comparison against room tickets
              </p>
            </div>
            <span className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <AlertTriangle className="w-[18px] h-[18px]" strokeWidth={1.6} aria-hidden="true" />
            </span>
          </div>

          <div className="flex items-end justify-between gap-2 pt-5 mt-4 border-t border-on-background/10">
            <div>
              <span className="text-3xl font-mono font-semibold text-on-background tabular-nums block leading-none">
                {loading ? '—' : summary.needsReview}
              </span>
              <span className="text-[13px] text-on-surface-muted mt-1.5 block">
                Flagged items
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 text-sm font-headline font-semibold text-primary">
              <span>Open queue</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
            </span>
          </div>
        </Link>
      </section>

      {/* Active Open Reports Table */}
      <Card
        title="Active open reports"
        subtitle="Latest hardware complaints awaiting technician dispatch"
        action={
          <Link
            to="/reports"
            className="text-sm font-headline font-semibold text-primary hover:underline inline-flex items-center gap-1"
          >
            <span>View all reports</span>
            <ChevronRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
          </Link>
        }
        bodyClassName="p-0"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low/70 border-b border-on-background/10 text-[13px] font-headline font-semibold text-on-surface-muted">
                <th className="py-3.5 px-6">Photo</th>
                <th className="py-3.5 px-6">Equipment</th>
                <th className="py-3.5 px-6">Location</th>
                <th className="py-3.5 px-6">Reports</th>
                <th className="py-3.5 px-6">Status</th>
                <th className="py-3.5 px-6">Logged</th>
                <th className="py-3.5 px-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-on-background/10 text-[15px] font-sans text-on-background">
              {loading ? (
                <tr>
                  <td colSpan="7" className="py-12 text-center text-on-surface-muted text-sm">
                    <Loader2 className="w-5 h-5 animate-spin text-primary mx-auto mb-2" strokeWidth={1.5} />
                    <p>Loading priority reports</p>
                  </td>
                </tr>
              ) : topReports.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-12 text-center text-on-surface-variant text-[15px]">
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
                    <td className="py-4 px-6" onClick={(e) => e.stopPropagation()}>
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
                          <Maximize2 className="w-4 h-4" strokeWidth={1.5} />
                        </span>
                      </button>
                    </td>
                    <td className="py-4 px-6">
                      <span className="font-headline font-semibold text-[15px] text-on-background capitalize block leading-snug">
                        {report.deviceType.replace('_', ' ')}
                      </span>
                      {report.deviceNumber && (
                        <span className="font-mono text-[13px] text-on-surface-muted tabular-nums">
                          {report.deviceNumber}
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-6">
                      <span className="font-medium text-sm text-on-background block">{report.buildingName}</span>
                      <span className="text-[13px] text-on-surface-muted tabular-nums">Room {report.roomName}</span>
                    </td>
                    <td className="py-4 px-6">
                      {report.reportCount > 1 ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[13px] font-mono font-medium tabular-nums bg-red-50/80 text-status-rejected border border-status-rejected/20">
                          {report.reportCount} reports
                        </span>
                      ) : (
                        <span className="text-[13px] font-mono text-on-surface-muted tabular-nums">
                          1 report
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-6">
                      <Badge status={report.status} />
                    </td>
                    <td className="py-4 px-6 text-[13px] font-mono tabular-nums text-on-surface-muted whitespace-nowrap">
                      {new Date(report.createdAt).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>
                    <td className="py-4 px-6 text-right">
                      <Link
                        to={`/reports/${report.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className="min-w-[38px] min-h-[38px] inline-flex items-center justify-center rounded-lg text-on-surface-variant hover:text-primary hover:bg-primary/10 transition-colors"
                        title="View report details"
                        aria-label="View report details"
                      >
                        <Eye className="w-[18px] h-[18px]" strokeWidth={1.6} />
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
