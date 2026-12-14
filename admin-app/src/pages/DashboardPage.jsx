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
      dotColor: 'bg-status-open',
      to: '/reports?status=open',
    },
    {
      label: 'In progress',
      value: summary.inProgress,
      dotColor: 'bg-status-in-progress',
      to: '/reports?status=in_progress',
    },
    {
      label: 'Resolved',
      value: summary.resolved,
      dotColor: 'bg-status-resolved',
      to: '/reports?status=resolved',
    },
    {
      label: 'Rejected',
      value: summary.rejected,
      dotColor: 'bg-status-rejected',
      to: '/reports?status=rejected',
    },
  ];

  const totalPipeline = summary.open + summary.inProgress + summary.resolved + summary.rejected;
  const pct = (value) => (totalPipeline > 0 ? Math.round((value / totalPipeline) * 100) : 0);

  return (
    <div className="space-y-5 animate-fadeIn">
      {error && (
        <div className="p-4 rounded-xl bg-red-50/70 border border-status-rejected/25 text-status-rejected text-sm font-medium">
          {error}
        </div>
      )}

      {/* Unified 4-Column Status Ledger */}
      <section
        aria-label="Ticket status counts"
        className="bg-surface-container-lowest rounded-2xl border border-on-background/10 shadow-subtle grid grid-cols-2 lg:grid-cols-4 overflow-hidden animate-stagger-1"
      >
        {statTiles.map((tile, idx) => (
          <button
            key={tile.label}
            type="button"
            onClick={() => navigate(tile.to)}
            className={`group text-left px-6 py-5 transition-colors hover:bg-surface-container-low/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/40 ${
              idx % 2 === 1 ? 'border-l border-on-background/10' : ''
            } ${
              idx === 2 ? 'lg:border-l border-on-background/10' : ''
            } ${idx >= 2 ? 'border-t border-on-background/10 lg:border-t-0' : ''}`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-[15px] font-headline font-semibold text-on-background group-hover:text-primary transition-colors">
                <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${tile.dotColor}`} aria-hidden="true" />
                <span>{tile.label}</span>
              </span>
              <span className="text-sm font-mono font-medium text-on-surface-muted tabular-nums">
                {loading ? '—' : `${pct(tile.value)}%`}
              </span>
            </div>

            <div className="mt-3 flex items-baseline justify-between gap-2">
              <span className="text-4xl font-mono font-semibold text-on-background tabular-nums tracking-tight leading-none">
                {loading ? '—' : tile.value}
              </span>
              <ChevronRight
                className="w-4 h-4 text-on-surface-muted opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-[opacity,transform] duration-150"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </div>
          </button>
        ))}
      </section>

      {/* Asymmetric Distribution & Review Strip */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch animate-stagger-2">
        {/* Left 8 cols: Ticket Distribution */}
        <div className="lg:col-span-8 bg-surface-container-lowest rounded-2xl border border-on-background/10 shadow-subtle p-6 flex flex-col justify-between gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-headline font-semibold text-lg text-on-background tracking-tight">
              Ticket distribution
            </h2>
            <div className="flex items-center gap-3 text-[15px] font-mono tabular-nums">
              <span className="font-semibold text-on-background">
                {loading ? '—' : `${totalPipeline} total`}
              </span>
              <span className="text-on-background/25" aria-hidden="true">·</span>
              <span className="font-semibold text-primary">
                {loading ? '—' : `${summary.totalToday} today`}
              </span>
            </div>
          </div>

          <div className="h-4 w-full rounded-lg overflow-hidden bg-surface-container flex gap-1">
            {!loading && totalPipeline > 0 ? (
              <div className="h-full w-full flex gap-1 animate-barGrow">
                {summary.open > 0 && (
                  <div
                    style={{ width: `${(summary.open / totalPipeline) * 100}%` }}
                    className="bg-status-open h-full first:rounded-l-lg last:rounded-r-lg transition-[width] duration-300"
                    title={`Open: ${summary.open}`}
                  />
                )}
                {summary.inProgress > 0 && (
                  <div
                    style={{ width: `${(summary.inProgress / totalPipeline) * 100}%` }}
                    className="bg-status-in-progress h-full first:rounded-l-lg last:rounded-r-lg transition-[width] duration-300"
                    title={`In progress: ${summary.inProgress}`}
                  />
                )}
                {summary.resolved > 0 && (
                  <div
                    style={{ width: `${(summary.resolved / totalPipeline) * 100}%` }}
                    className="bg-status-resolved h-full first:rounded-l-lg last:rounded-r-lg transition-[width] duration-300"
                    title={`Resolved: ${summary.resolved}`}
                  />
                )}
                {summary.rejected > 0 && (
                  <div
                    style={{ width: `${(summary.rejected / totalPipeline) * 100}%` }}
                    className="bg-status-rejected h-full first:rounded-l-lg last:rounded-r-lg transition-[width] duration-300"
                    title={`Rejected: ${summary.rejected}`}
                  />
                )}
              </div>
            ) : null}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {statTiles.map((tile) => (
              <div
                key={tile.label}
                className="rounded-xl bg-surface-container-low/80 border border-on-background/5 px-3.5 py-2.5 flex flex-col gap-1"
              >
                <span className="inline-flex items-center gap-2 text-sm font-medium text-on-surface-variant">
                  <span className={`w-2.5 h-2.5 rounded-sm shrink-0 ${tile.dotColor}`} aria-hidden="true" />
                  <span className="truncate">{tile.label}</span>
                </span>
                <span className="text-[15px] font-mono font-semibold text-on-background tabular-nums">
                  {loading ? '—' : `${tile.value} (${pct(tile.value)}%)`}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right 4 cols: Needs Review Action Panel */}
        <Link
          to="/needs-review"
          className={`group lg:col-span-4 rounded-2xl p-6 border flex flex-col justify-between hover-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
            summary.needsReview > 0
              ? 'bg-primary/[0.04] border-primary/25 hover:border-primary/50 hover:shadow-card'
              : 'bg-surface-container-lowest border-on-background/10 hover:border-primary/40 shadow-subtle hover:shadow-card'
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-headline font-semibold text-primary tracking-tight">
              Needs review
            </h2>
            <span className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
            </span>
          </div>

          <div className="my-4">
            <span className="text-4xl font-mono font-semibold text-on-background tabular-nums block leading-none">
              {loading ? '—' : summary.needsReview}
            </span>
            <span className="text-[15px] font-medium text-on-surface-variant mt-2 block">
              Missing asset tags
            </span>
          </div>

          <div className="pt-4 border-t border-on-background/10 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-[15px] font-headline font-semibold text-primary">
              <span>Review queue</span>
              <ArrowRight
                className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-150"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </span>
          </div>
        </Link>
      </section>

      {/* Active Open Reports Table */}
      <Card
        title="Active open reports"
        className="animate-stagger-3"
        action={
          <Link
            to="/reports"
            className="text-[15px] font-headline font-semibold text-primary hover:underline inline-flex items-center gap-1"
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
              <tr className="bg-surface-container-low/70 border-b border-on-background/10 text-sm font-headline font-semibold text-on-surface-variant">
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
                    <p>Loading open reports</p>
                  </td>
                </tr>
              ) : topReports.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-12 text-center text-on-surface-variant text-base">
                    No open reports in queue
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
                          <Maximize2 className="w-4 h-4" strokeWidth={1.5} />
                        </span>
                      </button>
                    </td>
                    <td className="py-3.5 px-6">
                      <span className="font-headline font-semibold text-base text-on-background capitalize block leading-snug">
                        {report.deviceType.replace('_', ' ')}
                      </span>
                      {report.deviceNumber && (
                        <span className="font-mono text-sm text-on-surface-muted tabular-nums">
                          {report.deviceNumber}
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-6">
                      <span className="font-medium text-[15px] text-on-background block">{report.buildingName}</span>
                      <span className="text-sm text-on-surface-muted tabular-nums">Room {report.roomName}</span>
                    </td>
                    <td className="py-3.5 px-6">
                      {report.reportCount > 1 ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-sm font-mono font-semibold tabular-nums bg-red-50/80 text-status-rejected border border-status-rejected/20">
                          {report.reportCount} reports
                        </span>
                      ) : (
                        <span className="text-sm font-mono text-on-surface-muted tabular-nums">
                          1 report
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-6">
                      <Badge status={report.status} />
                    </td>
                    <td className="py-3.5 px-6 text-sm font-mono tabular-nums text-on-surface-muted whitespace-nowrap">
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
                        className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg text-on-surface-variant hover:text-primary hover:bg-primary/10 transition-colors"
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
