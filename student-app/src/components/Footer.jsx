import { Link } from 'react-router-dom';

const PORTAL_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/report', label: 'Report fault' },
  { to: '/track', label: 'Track status' },
];

const GOVERNANCE_LINKS = [
  { to: '/privacy', label: 'Privacy policy' },
  { to: '/terms', label: 'Terms of service' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface-container-lowest border-t border-on-background/10 mt-auto">
      <div className="max-w-container-max mx-auto px-gutter">
        {/* Compact Footer Row */}
        <div className="py-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* Brand Summary */}
          <div className="md:col-span-6 flex flex-col items-start gap-1.5">
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-headline text-base font-semibold text-on-background tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded-md"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" fill="#004349" />
                <path
                  d="M12 7v10M7 12h10"
                  stroke="#ffffff"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <span>CampusPlus</span>
            </Link>
            <p className="text-[13px] text-on-surface-variant max-w-sm leading-snug">
              Zero-login campus laboratory and classroom hardware fault reporting.
            </p>
          </div>

          {/* Link Columns */}
          <div className="md:col-span-6 grid grid-cols-2 gap-6 sm:max-w-sm md:ml-auto md:w-full">
            <nav aria-label="Portal navigation">
              <h3 className="text-[13px] font-headline font-medium text-on-surface-muted mb-1.5">
                Portal
              </h3>
              <ul className="flex flex-col gap-0.5 text-[13px] font-sans">
                {PORTAL_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="inline-block py-0.5 text-on-surface-variant hover:text-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Legal navigation">
              <h3 className="text-[13px] font-headline font-medium text-on-surface-muted mb-1.5">
                Legal
              </h3>
              <ul className="flex flex-col gap-0.5 text-[13px] font-sans">
                {GOVERNANCE_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="inline-block py-0.5 text-on-surface-variant hover:text-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* Bottom Hairline Legal Bar */}
        <div className="py-3 border-t border-on-background/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[13px] text-on-surface-muted">
          <span className="tabular-nums">&copy; {currentYear} CampusPlus</span>
          <span>Institutional equipment maintenance portal</span>
        </div>
      </div>
    </footer>
  );
}
