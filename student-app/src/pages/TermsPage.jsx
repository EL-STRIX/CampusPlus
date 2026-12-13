import { Link } from 'react-router-dom';
import { ArrowRight, ShieldAlert } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';

const TERMS_SECTIONS = [
  { id: 'acceptance', step: '01', title: 'Acceptance of terms' },
  { id: 'permitted', step: '02', title: 'Permitted & acceptable use' },
  { id: 'prohibited', step: '03', title: 'Prohibited conduct' },
  { id: 'prioritization', step: '04', title: 'Prioritization & SLA' },
  { id: 'modifications', step: '05', title: 'Modifications to terms' },
];

export default function TermsPage() {
  return (
    <div className="pt-10 pb-16 px-gutter max-w-container-max mx-auto w-full flex-grow animate-fadeIn">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Sticky Table of Contents */}
        <aside className="lg:col-span-4 flex flex-col justify-start lg:sticky lg:top-24">
          <span className="text-xs font-headline font-medium text-primary mb-2">
            Acceptable use policy
          </span>
          <h1 className="text-3xl sm:text-4xl font-headline font-semibold text-on-background tracking-tight mb-2">
            Terms of Service
          </h1>
          <p className="text-xs font-mono text-on-surface-muted tabular-nums mb-6">
            Updated August 2026 · CampusPlus
          </p>

          <div className="bg-surface-container-lowest p-5 rounded-2xl border border-on-background/10 shadow-subtle flex flex-col gap-3.5">
            <h2 className="font-headline font-semibold text-sm text-on-background">
              Contents
            </h2>

            <nav aria-label="Terms sections" className="flex flex-col gap-1">
              {TERMS_SECTIONS.map((sec) => (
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
                <ShieldAlert className="w-4 h-4 text-primary shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>Campus code applies</span>
              </span>
              <Link
                to="/privacy"
                className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
              >
                <span>Privacy</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </aside>

        {/* Right Editorial Document Sheet */}
        <div className="lg:col-span-8">
          <Card padding="none" className="overflow-hidden divide-y divide-on-background/10">
            {/* 01 Acceptance */}
            <section id="acceptance" className="scroll-mt-24 p-6 sm:p-8 space-y-3">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs font-medium text-primary tabular-nums">01</span>
                <h2 className="text-lg font-headline font-semibold text-on-background">
                  Acceptance of terms
                </h2>
              </div>
              <p className="text-sm sm:text-[15px] text-on-surface-variant leading-[1.7] max-w-[65ch]">
                By accessing and submitting hardware defect reports through CampusPlus, you agree to comply with and be bound by these Terms of Service and your institution&apos;s campus code of conduct. If you do not agree with these terms, please do not use this portal.
              </p>
            </section>

            {/* 02 Permitted Use */}
            <section id="permitted" className="scroll-mt-24 p-6 sm:p-8 space-y-4">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs font-medium text-primary tabular-nums">02</span>
                <h2 className="text-lg font-headline font-semibold text-on-background">
                  Permitted &amp; acceptable use
                </h2>
              </div>
              <p className="text-sm sm:text-[15px] text-on-surface-variant leading-[1.7] max-w-[65ch]">
                CampusPlus is provided exclusively for reporting legitimate hardware failures, equipment damage, or facility issues within university laboratories, lecture halls, and academic spaces.
              </p>
              <dl className="divide-y divide-on-background/10 border-t border-b border-on-background/10 text-sm">
                <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                  <dt className="sm:col-span-4 font-headline font-semibold text-on-background">
                    Truthful submissions
                  </dt>
                  <dd className="sm:col-span-8 text-on-surface-variant leading-relaxed">
                    Provide accurate details regarding the device type, room number, and nature of the issue.
                  </dd>
                </div>
                <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                  <dt className="sm:col-span-4 font-headline font-semibold text-on-background">
                    Authentic identification
                  </dt>
                  <dd className="sm:col-span-8 text-on-surface-variant leading-relaxed">
                    Submit reports using your genuine Student Roll / Registration Code.
                  </dd>
                </div>
                <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                  <dt className="sm:col-span-4 font-headline font-semibold text-on-background">
                    Clear evidence
                  </dt>
                  <dd className="sm:col-span-8 text-on-surface-variant leading-relaxed">
                    Capture clear, genuine live photos reflecting the state of the malfunctioning hardware.
                  </dd>
                </div>
              </dl>
            </section>

            {/* 03 Prohibited Conduct */}
            <section id="prohibited" className="scroll-mt-24 p-6 sm:p-8 space-y-4">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs font-medium text-primary tabular-nums">03</span>
                <h2 className="text-lg font-headline font-semibold text-on-background">
                  Prohibited conduct
                </h2>
              </div>
              <p className="text-sm sm:text-[15px] text-on-surface-variant leading-[1.7] max-w-[65ch]">
                Users of CampusPlus are strictly prohibited from engaging in any of the following activities:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1">
                <div className="border-l-2 border-status-rejected pl-4 space-y-1">
                  <h3 className="font-headline font-semibold text-sm text-status-rejected">
                    False or spam reports
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    Submitting fraudulent, prank, duplicate, or intentionally misleading defect reports to disrupt campus facilities.
                  </p>
                </div>
                <div className="border-l-2 border-status-rejected pl-4 space-y-1">
                  <h3 className="font-headline font-semibold text-sm text-status-rejected">
                    Inappropriate uploads
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    Uploading offensive, explicit, copyrighted, or malicious media files unrelated to equipment maintenance.
                  </p>
                </div>
                <div className="border-l-2 border-status-rejected pl-4 space-y-1">
                  <h3 className="font-headline font-semibold text-sm text-status-rejected">
                    System tampering
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    Attempting to bypass rate limiting, execute denial-of-service, or probe administrative API endpoints.
                  </p>
                </div>
                <div className="border-l-2 border-status-rejected pl-4 space-y-1">
                  <h3 className="font-headline font-semibold text-sm text-status-rejected">
                    Impersonation
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    Submitting tickets using other students&apos; identification codes or falsifying academic affiliations.
                  </p>
                </div>
              </div>
            </section>

            {/* 04 Maintenance Prioritization */}
            <section id="prioritization" className="scroll-mt-24 p-6 sm:p-8 space-y-3">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs font-medium text-primary tabular-nums">04</span>
                <h2 className="text-lg font-headline font-semibold text-on-background">
                  Maintenance prioritization &amp; service availability
                </h2>
              </div>
              <p className="text-sm sm:text-[15px] text-on-surface-variant leading-[1.7] max-w-[65ch]">
                Submitting a report does not guarantee immediate repair. Facilities staff prioritize tickets based on multiple factors including report frequency, severity, laboratory usage, and technician availability. CampusPlus is provided on an &quot;as is&quot; basis to support institutional operations.
              </p>
            </section>

            {/* 05 Modifications */}
            <section id="modifications" className="scroll-mt-24 p-6 sm:p-8 space-y-3">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs font-medium text-primary tabular-nums">05</span>
                <h2 className="text-lg font-headline font-semibold text-on-background">
                  Modifications to terms
                </h2>
              </div>
              <p className="text-sm sm:text-[15px] text-on-surface-variant leading-[1.7] max-w-[65ch]">
                The university administration reserves the right to update these terms at any time. Continued use of the portal after modifications constitutes acceptance of the updated terms.
              </p>
            </section>

            {/* Bottom Action Strip */}
            <div className="p-6 sm:px-8 sm:py-5 bg-surface-container-low/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <Button to="/report" variant="primary" size="md">
                I understand — report an issue
              </Button>
              <Link
                to="/privacy"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
              >
                <span>Read Privacy Policy</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
