import Card from '../components/Card';

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-10 pb-16 px-gutter max-w-3xl mx-auto w-full flex-grow animate-fadeIn">
      {/* Document Header */}
      <header className="mb-8">
        <span className="text-xs font-headline font-medium text-primary block mb-2">
          Institutional data governance
        </span>
        <h1 className="text-3xl sm:text-4xl font-headline font-semibold text-on-background tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-xs font-mono text-on-surface-muted tabular-nums mt-2">
          Last updated: August 2026 · CampusPlus
        </p>
      </header>

      {/* Pure Document Sheet */}
      <Card padding="none" className="overflow-hidden divide-y divide-on-background/10">
        {/* 01 Overview */}
        <section className="p-6 sm:p-8 space-y-2.5">
          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-xs font-medium text-primary tabular-nums">01</span>
            <h2 className="text-lg font-headline font-semibold text-on-background">
              Overview &amp; scope
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-on-surface-variant leading-[1.7]">
            CampusPlus is an institutional facility maintenance and equipment fault reporting system. We prioritize student convenience and privacy by offering a zero-login reporting experience. This policy explains what information we collect when you submit a maintenance ticket, why we collect it, and how your data is handled securely.
          </p>
        </section>

        {/* 02 Information Collected */}
        <section className="p-6 sm:p-8 space-y-3.5">
          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-xs font-medium text-primary tabular-nums">02</span>
            <h2 className="text-lg font-headline font-semibold text-on-background">
              Information collected during report submission
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-on-surface-variant leading-[1.7]">
            When a student submits a hardware fault report, CampusPlus collects the following specific data points:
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
                An uploaded image demonstrating the physical fault or broken device state.
              </dd>
            </div>
          </dl>
        </section>

        {/* 03 Purpose & Use */}
        <section className="p-6 sm:p-8 space-y-3.5">
          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-xs font-medium text-primary tabular-nums">03</span>
            <h2 className="text-lg font-headline font-semibold text-on-background">
              Purpose &amp; use of data
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-on-surface-variant leading-[1.7]">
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
        <section className="p-6 sm:p-8 space-y-2.5">
          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-xs font-medium text-primary tabular-nums">04</span>
            <h2 className="text-lg font-headline font-semibold text-on-background">
              Photographic evidence &amp; media privacy
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-on-surface-variant leading-[1.7]">
            Photographs submitted via CampusPlus must focus strictly on the faulty campus hardware (e.g., cracked monitor, faulty keyboard, malfunctioning projector). We do not perform facial recognition or automated biometric scanning. Images are stored securely on campus servers with access restricted to authorized facilities maintenance staff.
          </p>
        </section>

        {/* 05 Security */}
        <section className="p-6 sm:p-8 space-y-2.5">
          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-xs font-medium text-primary tabular-nums">05</span>
            <h2 className="text-lg font-headline font-semibold text-on-background">
              Security &amp; access control
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-on-surface-variant leading-[1.7]">
            All data transmissions are encrypted using standard TLS protocols. Access to submitted reports, student codes, and audit logs is restricted to authenticated campus administrative staff and facilities personnel using industry-standard JWT authentication and password hashing.
          </p>
        </section>

        {/* 06 Contact */}
        <section className="p-6 sm:p-8 space-y-2.5">
          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-xs font-medium text-primary tabular-nums">06</span>
            <h2 className="text-lg font-headline font-semibold text-on-background">
              Contact &amp; inquiries
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-on-surface-variant leading-[1.7]">
            For any questions or privacy concerns regarding the CampusPlus reporting platform, please reach out to your University Facilities &amp; IT Administration office.
          </p>
        </section>
      </Card>
    </div>
  );
}
