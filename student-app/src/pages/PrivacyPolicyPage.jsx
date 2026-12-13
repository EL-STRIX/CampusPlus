import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';

const POLICY_SECTIONS = [
  { id: 'overview', step: '01', title: 'Overview & scope' },
  { id: 'collected', step: '02', title: 'Information collected' },
  { id: 'usage', step: '03', title: 'Purpose & use of data' },
  { id: 'media', step: '04', title: 'Photo & media privacy' },
  { id: 'security', step: '05', title: 'Security & access control' },
  { id: 'contact', step: '06', title: 'Contact & inquiries' },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-10 pb-16 px-gutter max-w-container-max mx-auto w-full flex-grow animate-fadeIn">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Sticky Table of Contents */}
        <aside className="lg:col-span-4 flex flex-col justify-start lg:sticky lg:top-24">
          <span className="text-xs font-headline font-medium text-primary mb-2">
            Institutional data governance
          </span>
          <h1 className="text-3xl sm:text-4xl font-headline font-semibold text-on-background tracking-tight mb-2">
            Privacy Policy
          </h1>
          <p className="text-xs font-mono text-on-surface-muted tabular-nums mb-6">
            Updated August 2026 · CampusPlus
          </p>

          <div className="bg-surface-container-lowest p-5 rounded-2xl border border-on-background/10 shadow-subtle flex flex-col gap-3.5">
            <h2 className="font-headline font-semibold text-sm text-on-background">
              Contents
            </h2>

            <nav aria-label="Privacy policy sections" className="flex flex-col gap-1">
              {POLICY_SECTIONS.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-surface-container-low transition-colors group"
                >
                  <span className="w-6 h-6 rounded-md bg-surface-container text-on-surface-variant group-hover:text-primary flex items-center justify-center shrink-0 font-mono text-[11px] font-medium transition-colors">
                    {sec.step}
                  </span>
                  <span className="text-xs font-sans text-on-surface-variant group-hover:text-on-background">
                    {sec.title}
                  </span>
                </a>
              ))}
            </nav>

            <div className="pt-3 border-t border-on-background/10 flex items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 text-on-surface-muted">
                <ShieldCheck className="w-4 h-4 text-primary shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>Zero-login portal</span>
              </span>
              <Link
                to="/terms"
                className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
              >
                <span>Terms</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </aside>

        {/* Right Editorial Document Sheet */}
        <div className="lg:col-span-8">
          <Card padding="none" className="overflow-hidden divide-y divide-on-background/10">
            {/* 01 Overview */}
            <section id="overview" className="scroll-mt-24 p-6 sm:p-8 space-y-3">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs font-medium text-primary tabular-nums">01</span>
                <h2 className="text-lg font-headline font-semibold text-on-background">
                  Overview &amp; scope
                </h2>
              </div>
              <p className="text-sm sm:text-[15px] text-on-surface-variant leading-[1.7] max-w-[65ch]">
                CampusPlus is an institutional facility maintenance and equipment fault reporting system. We prioritize student convenience and privacy by offering a zero-login reporting experience. This policy explains what information we collect when you submit a maintenance ticket, why we collect it, and how your data is handled securely.
              </p>
            </section>

            {/* 02 Information Collected */}
            <section id="collected" className="scroll-mt-24 p-6 sm:p-8 space-y-4">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs font-medium text-primary tabular-nums">02</span>
                <h2 className="text-lg font-headline font-semibold text-on-background">
                  Information collected during report submission
                </h2>
              </div>
              <p className="text-sm sm:text-[15px] text-on-surface-variant leading-[1.7] max-w-[65ch]">
                When a student submits a hardware fault report, CampusPlus collects four specific data points:
              </p>
              <dl className="divide-y divide-on-background/10 border-t border-b border-on-background/10 text-sm">
                <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                  <dt className="sm:col-span-4 font-headline font-semibold text-on-background">
                    Student identification
                  </dt>
                  <dd className="sm:col-span-8 text-on-surface-variant leading-relaxed">
                    Student Roll Number / University Code, Department, Academic Stream, and optional Year/Semester.
                  </dd>
                </div>
                <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                  <dt className="sm:col-span-4 font-headline font-semibold text-on-background">
                    Equipment location
                  </dt>
                  <dd className="sm:col-span-8 text-on-surface-variant leading-relaxed">
                    Campus Building and Room / Laboratory identifier.
                  </dd>
                </div>
                <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                  <dt className="sm:col-span-4 font-headline font-semibold text-on-background">
                    Hardware details
                  </dt>
                  <dd className="sm:col-span-8 text-on-surface-variant leading-relaxed">
                    Device category (e.g., Computer, Projector, HVAC), Asset / Device Tag Number (if visible), and descriptive fault notes.
                  </dd>
                </div>
                <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                  <dt className="sm:col-span-4 font-headline font-semibold text-on-background">
                    Photographic evidence
                  </dt>
                  <dd className="sm:col-span-8 text-on-surface-variant leading-relaxed">
                    An uploaded live camera image demonstrating the physical fault or broken device state.
                  </dd>
                </div>
              </dl>
            </section>

            {/* 03 Purpose & Use */}
            <section id="usage" className="scroll-mt-24 p-6 sm:p-8 space-y-4">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs font-medium text-primary tabular-nums">03</span>
                <h2 className="text-lg font-headline font-semibold text-on-background">
                  Purpose &amp; use of data
                </h2>
              </div>
              <p className="text-sm sm:text-[15px] text-on-surface-variant leading-[1.7] max-w-[65ch]">
                Collected data is used exclusively for campus maintenance operations:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1">
                <div className="border-l-2 border-primary pl-4 space-y-1">
                  <h3 className="font-headline font-semibold text-sm text-on-background">
                    Triage &amp; deduplication
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    Automatically linking multiple reports about the same faulty device to determine priority and prevent duplicate technician dispatches.
                  </p>
                </div>
                <div className="border-l-2 border-primary pl-4 space-y-1">
                  <h3 className="font-headline font-semibold text-sm text-on-background">
                    Verification &amp; audit trail
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    Verifying reported issues and maintaining an institutional accountability history of facility repairs.
                  </p>
                </div>
              </div>
            </section>

            {/* 04 Media Privacy */}
            <section id="media" className="scroll-mt-24 p-6 sm:p-8 space-y-3">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs font-medium text-primary tabular-nums">04</span>
                <h2 className="text-lg font-headline font-semibold text-on-background">
                  Photographic evidence &amp; media privacy
                </h2>
              </div>
              <p className="text-sm sm:text-[15px] text-on-surface-variant leading-[1.7] max-w-[65ch]">
                Photographs submitted via CampusPlus must focus strictly on the faulty campus hardware (e.g., cracked monitor, faulty keyboard, malfunctioning projector). We do not perform facial recognition or automated biometric scanning. Images are stored securely on campus servers with access restricted to authorized facilities maintenance staff.
              </p>
            </section>

            {/* 05 Security */}
            <section id="security" className="scroll-mt-24 p-6 sm:p-8 space-y-3">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs font-medium text-primary tabular-nums">05</span>
                <h2 className="text-lg font-headline font-semibold text-on-background">
                  Security &amp; access control
                </h2>
              </div>
              <p className="text-sm sm:text-[15px] text-on-surface-variant leading-[1.7] max-w-[65ch]">
                All data transmissions are encrypted using standard TLS protocols. Access to submitted reports, student codes, and audit logs is restricted to authenticated campus administrative staff and facilities personnel using industry-standard JWT authentication and password hashing.
              </p>
            </section>

            {/* 06 Contact */}
            <section id="contact" className="scroll-mt-24 p-6 sm:p-8 space-y-3">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs font-medium text-primary tabular-nums">06</span>
                <h2 className="text-lg font-headline font-semibold text-on-background">
                  Contact &amp; inquiries
                </h2>
              </div>
              <p className="text-sm sm:text-[15px] text-on-surface-variant leading-[1.7] max-w-[65ch]">
                For any questions or privacy concerns regarding the CampusPlus reporting platform, please reach out to your University Facilities &amp; IT Administration office.
              </p>
            </section>

            {/* Bottom Action Strip */}
            <div className="p-6 sm:px-8 sm:py-5 bg-surface-container-low/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <Button to="/report" variant="primary" size="md">
                Report an issue
              </Button>
              <Link
                to="/terms"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
              >
                <span>Read Terms of Service</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
