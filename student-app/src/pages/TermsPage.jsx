import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionWrapper from '../components/SectionWrapper';
import Card from '../components/Card';
import Button from '../components/Button';

export default function TermsPage() {
  return (
    <div className="py-12 md:py-16 animate-fadeIn">
      <SectionWrapper maxWidth="max-w-4xl">
        {/* Header */}
        <div className="mb-8 text-left">
          <p className="text-sm font-medium text-primary mb-2">
            Acceptable use policy
          </p>
          <h1 className="text-3xl sm:text-4xl font-headline font-semibold text-on-background tracking-tight">
            Terms of Service
          </h1>
          <p className="text-sm text-on-surface-variant mt-2 tabular-nums">
            Last updated: August 2026 · CampusPlus hardware management platform
          </p>
        </div>

        {/* Terms Content Card */}
        <Card padding="lg" className="space-y-8 sm:space-y-10">
          {/* Section 1: Acceptance */}
          <section className="space-y-2.5">
            <h2 className="text-lg font-headline font-semibold text-on-background flex items-baseline gap-2.5">
              <span className="font-mono text-xs font-medium text-primary tabular-nums">01</span>
              <span>Acceptance of terms</span>
            </h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              By accessing and submitting hardware defect reports through CampusPlus, you agree to comply with and be bound by these Terms of Service and your institution&apos;s campus code of conduct. If you do not agree with these terms, please do not use this portal.
            </p>
          </section>

          {/* Section 2: Permitted Use */}
          <section className="space-y-3 pt-6 border-t border-on-background/10">
            <h2 className="text-lg font-headline font-semibold text-on-background flex items-baseline gap-2.5">
              <span className="font-mono text-xs font-medium text-primary tabular-nums">02</span>
              <span>Permitted & acceptable use</span>
            </h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              CampusPlus is provided exclusively for reporting legitimate hardware failures, equipment damage, or facility issues within university laboratories, lecture halls, and academic spaces.
            </p>
            <ul className="list-disc list-inside space-y-2 text-sm text-on-surface-variant pl-1 leading-relaxed">
              <li>
                <strong className="font-medium text-on-background">Truthful submissions:</strong> You agree to provide accurate information regarding the device type, room number, and nature of the issue.
              </li>
              <li>
                <strong className="font-medium text-on-background">Authentic identification:</strong> Reports must be submitted using your genuine Student Roll / Registration Code.
              </li>
              <li>
                <strong className="font-medium text-on-background">Clear evidence:</strong> You agree to upload clear, genuine photos that accurately reflect the state of the damaged or malfunctioning hardware.
              </li>
            </ul>
          </section>

          {/* Section 3: Prohibited Conduct */}
          <section className="space-y-4 pt-6 border-t border-on-background/10">
            <h2 className="text-lg font-headline font-semibold text-on-background flex items-baseline gap-2.5">
              <span className="font-mono text-xs font-medium text-primary tabular-nums">03</span>
              <span>Prohibited conduct</span>
            </h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Users of CampusPlus are strictly prohibited from engaging in any of the following activities:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-red-50/50 border border-status-rejected/20">
                <h3 className="font-headline font-semibold text-sm text-status-rejected mb-1">
                  False or spam reports
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Submitting fraudulent, prank, duplicate, or intentionally misleading defect reports to disrupt campus facilities.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-red-50/50 border border-status-rejected/20">
                <h3 className="font-headline font-semibold text-sm text-status-rejected mb-1">
                  Inappropriate uploads
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Uploading offensive, explicit, copyrighted, or malicious media files unrelated to equipment maintenance.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-red-50/50 border border-status-rejected/20">
                <h3 className="font-headline font-semibold text-sm text-status-rejected mb-1">
                  System tampering
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Attempting to bypass rate limiting, execute denial-of-service, or probe administrative API endpoints.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-red-50/50 border border-status-rejected/20">
                <h3 className="font-headline font-semibold text-sm text-status-rejected mb-1">
                  Impersonation
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Submitting tickets using other students&apos; identification codes or falsifying academic affiliations.
                </p>
              </div>
            </div>
          </section>

          {/* Section 4: Maintenance Triage & SLAs */}
          <section className="space-y-2.5 pt-6 border-t border-on-background/10">
            <h2 className="text-lg font-headline font-semibold text-on-background flex items-baseline gap-2.5">
              <span className="font-mono text-xs font-medium text-primary tabular-nums">04</span>
              <span>Maintenance prioritization & service availability</span>
            </h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Submitting a report does not guarantee immediate repair. Facilities staff prioritize tickets based on multiple factors including report frequency, severity, laboratory usage, and technician availability. CampusPlus is provided on an &quot;as is&quot; basis to support institutional operations.
            </p>
          </section>

          {/* Section 5: Modifications */}
          <section className="space-y-2.5 pt-6 border-t border-on-background/10">
            <h2 className="text-lg font-headline font-semibold text-on-background flex items-baseline gap-2.5">
              <span className="font-mono text-xs font-medium text-primary tabular-nums">05</span>
              <span>Modifications to terms</span>
            </h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              The university administration reserves the right to update these terms at any time. Continued use of the portal after modifications constitutes acceptance of the updated terms.
            </p>
          </section>

          {/* Action CTA */}
          <div className="pt-6 border-t border-on-background/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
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
      </SectionWrapper>
    </div>
  );
}
