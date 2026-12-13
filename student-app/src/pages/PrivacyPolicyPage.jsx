import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionWrapper from '../components/SectionWrapper';
import Card from '../components/Card';
import Button from '../components/Button';

export default function PrivacyPolicyPage() {
  return (
    <div className="py-12 md:py-16 animate-fadeIn">
      <SectionWrapper maxWidth="max-w-4xl">
        {/* Header */}
        <div className="mb-8 text-left">
          <p className="text-sm font-medium text-primary mb-2">
            Institutional data governance
          </p>
          <h1 className="text-3xl sm:text-4xl font-headline font-semibold text-on-background tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-sm text-on-surface-variant mt-2 tabular-nums">
            Last updated: August 2026 · CampusPlus hardware management platform
          </p>
        </div>

        {/* Policy Content Card */}
        <Card padding="lg" className="space-y-8 sm:space-y-10">
          {/* Section 1: Overview */}
          <section className="space-y-2.5">
            <h2 className="text-lg font-headline font-semibold text-on-background flex items-baseline gap-2.5">
              <span className="font-mono text-xs font-medium text-primary tabular-nums">01</span>
              <span>Overview & scope</span>
            </h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              CampusPlus is an institutional facility maintenance and equipment fault reporting system. We prioritize student convenience and privacy by offering a zero-login reporting experience. This policy explains what information we collect when you submit a maintenance ticket, why we collect it, and how your data is handled securely.
            </p>
          </section>

          {/* Section 2: Information Collected */}
          <section className="space-y-3 pt-6 border-t border-on-background/10">
            <h2 className="text-lg font-headline font-semibold text-on-background flex items-baseline gap-2.5">
              <span className="font-mono text-xs font-medium text-primary tabular-nums">02</span>
              <span>Information collected during report submission</span>
            </h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              When a student submits a hardware fault report, CampusPlus collects the following specific data points:
            </p>
            <ul className="list-disc list-inside space-y-2 text-sm text-on-surface-variant pl-1 leading-relaxed">
              <li>
                <strong className="font-medium text-on-background">Student identification:</strong> Student Roll Number / University Code, Department, Academic Stream, and optional Year/Semester.
              </li>
              <li>
                <strong className="font-medium text-on-background">Equipment location:</strong> Campus Building and Room / Laboratory identifier.
              </li>
              <li>
                <strong className="font-medium text-on-background">Hardware details:</strong> Device category (e.g., Computer, Projector, HVAC), Asset / Device Tag Number (if visible), and descriptive fault notes.
              </li>
              <li>
                <strong className="font-medium text-on-background">Photographic evidence:</strong> An uploaded image demonstrating the physical fault or broken device state.
              </li>
            </ul>
          </section>

          {/* Section 3: Purpose & Usage */}
          <section className="space-y-4 pt-6 border-t border-on-background/10">
            <h2 className="text-lg font-headline font-semibold text-on-background flex items-baseline gap-2.5">
              <span className="font-mono text-xs font-medium text-primary tabular-nums">03</span>
              <span>Purpose & use of data</span>
            </h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Collected data is used exclusively for campus maintenance operations:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-surface-container-low border border-on-background/10">
                <h3 className="font-headline font-semibold text-sm text-on-background mb-1">
                  Triage & deduplication
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Automatically linking multiple reports about the same faulty device to determine priority and prevent duplicate technician dispatches.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-surface-container-low border border-on-background/10">
                <h3 className="font-headline font-semibold text-sm text-on-background mb-1">
                  Verification & audit trail
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Verifying reported issues and maintaining an institutional accountability history of facility repairs.
                </p>
              </div>
            </div>
          </section>

          {/* Section 4: Photo Guidelines & Privacy */}
          <section className="space-y-2.5 pt-6 border-t border-on-background/10">
            <h2 className="text-lg font-headline font-semibold text-on-background flex items-baseline gap-2.5">
              <span className="font-mono text-xs font-medium text-primary tabular-nums">04</span>
              <span>Photographic evidence & media privacy</span>
            </h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Photographs submitted via CampusPlus must focus strictly on the faulty campus hardware (e.g., cracked monitor, faulty keyboard, malfunctioning projector). We do not perform facial recognition or automated biometric scanning. Images are stored securely on campus servers with access restricted to authorized facilities maintenance staff.
            </p>
          </section>

          {/* Section 5: Data Security & Access Controls */}
          <section className="space-y-2.5 pt-6 border-t border-on-background/10">
            <h2 className="text-lg font-headline font-semibold text-on-background flex items-baseline gap-2.5">
              <span className="font-mono text-xs font-medium text-primary tabular-nums">05</span>
              <span>Security & access control</span>
            </h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              All data transmissions are encrypted using standard TLS protocols. Access to submitted reports, student codes, and audit logs is restricted to authenticated campus administrative staff and facilities personnel using industry-standard JWT authentication and password hashing.
            </p>
          </section>

          {/* Section 6: Contact */}
          <section className="space-y-2.5 pt-6 border-t border-on-background/10">
            <h2 className="text-lg font-headline font-semibold text-on-background flex items-baseline gap-2.5">
              <span className="font-mono text-xs font-medium text-primary tabular-nums">06</span>
              <span>Contact & inquiries</span>
            </h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              For any questions or privacy concerns regarding the CampusPlus reporting platform, please reach out to your University Facilities & IT Administration office.
            </p>
          </section>

          {/* Action CTA */}
          <div className="pt-6 border-t border-on-background/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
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
      </SectionWrapper>
    </div>
  );
}
