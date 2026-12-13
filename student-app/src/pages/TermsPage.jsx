import Card from '../components/Card';

export default function TermsPage() {
  return (
    <div className="pt-10 pb-16 px-gutter max-w-3xl mx-auto w-full flex-grow animate-fadeIn">
      {/* Document Header */}
      <header className="mb-8">
        <span className="text-xs font-headline font-medium text-primary block mb-2">
          Acceptable use policy
        </span>
        <h1 className="text-3xl sm:text-4xl font-headline font-semibold text-on-background tracking-tight">
          Terms of Service
        </h1>
        <p className="text-xs font-mono text-on-surface-muted tabular-nums mt-2">
          Last updated: August 2026 · CampusPlus
        </p>
      </header>

      {/* Pure Document Sheet */}
      <Card padding="none" className="overflow-hidden divide-y divide-on-background/10">
        {/* 01 Acceptance */}
        <section className="p-6 sm:p-8 space-y-2.5">
          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-xs font-medium text-primary tabular-nums">01</span>
            <h2 className="text-lg font-headline font-semibold text-on-background">
              Acceptance of terms
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-on-surface-variant leading-[1.7]">
            By accessing and submitting hardware defect reports through CampusPlus, you agree to comply with and be bound by these Terms of Service and your institution&apos;s campus code of conduct. If you do not agree with these terms, please do not use this portal.
          </p>
        </section>

        {/* 02 Permitted Use */}
        <section className="p-6 sm:p-8 space-y-3.5">
          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-xs font-medium text-primary tabular-nums">02</span>
            <h2 className="text-lg font-headline font-semibold text-on-background">
              Permitted &amp; acceptable use
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-on-surface-variant leading-[1.7]">
            CampusPlus is provided exclusively for reporting legitimate hardware failures, equipment damage, or facility issues within university laboratories, lecture halls, and academic spaces.
          </p>
          <dl className="divide-y divide-on-background/10 border-t border-b border-on-background/10 text-sm">
            <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
              <dt className="sm:col-span-4 font-headline font-semibold text-on-background">
                Truthful submissions
              </dt>
              <dd className="sm:col-span-8 text-on-surface-variant leading-relaxed">
                You agree to provide accurate information regarding the device type, room number, and nature of the issue.
              </dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
              <dt className="sm:col-span-4 font-headline font-semibold text-on-background">
                Authentic identification
              </dt>
              <dd className="sm:col-span-8 text-on-surface-variant leading-relaxed">
                Reports must be submitted using your genuine Student Roll / Registration Code.
              </dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
              <dt className="sm:col-span-4 font-headline font-semibold text-on-background">
                Clear evidence
              </dt>
              <dd className="sm:col-span-8 text-on-surface-variant leading-relaxed">
                You agree to upload clear, genuine photos that accurately reflect the state of the damaged or malfunctioning hardware.
              </dd>
            </div>
          </dl>
        </section>

        {/* 03 Prohibited Conduct */}
        <section className="p-6 sm:p-8 space-y-3.5">
          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-xs font-medium text-primary tabular-nums">03</span>
            <h2 className="text-lg font-headline font-semibold text-on-background">
              Prohibited conduct
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-on-surface-variant leading-[1.7]">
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
        <section className="p-6 sm:p-8 space-y-2.5">
          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-xs font-medium text-primary tabular-nums">04</span>
            <h2 className="text-lg font-headline font-semibold text-on-background">
              Maintenance prioritization &amp; service availability
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-on-surface-variant leading-[1.7]">
            Submitting a report does not guarantee immediate repair. Facilities staff prioritize tickets based on multiple factors including report frequency, severity, laboratory usage, and technician availability. CampusPlus is provided on an &quot;as is&quot; basis to support institutional operations.
          </p>
        </section>

        {/* 05 Modifications */}
        <section className="p-6 sm:p-8 space-y-2.5">
          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-xs font-medium text-primary tabular-nums">05</span>
            <h2 className="text-lg font-headline font-semibold text-on-background">
              Modifications to terms
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-on-surface-variant leading-[1.7]">
            The university administration reserves the right to update these terms at any time. Continued use of the portal after modifications constitutes acceptance of the updated terms.
          </p>
        </section>
      </Card>
    </div>
  );
}
