import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface-container-low border-t border-on-background/10 mt-auto">
      <div className="py-10 px-gutter max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2 font-headline text-base font-semibold text-on-background">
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
          </div>
          <p className="text-xs text-on-surface-variant max-w-md leading-relaxed">
            Zero-login campus laboratory and classroom hardware fault reporting for students and facilities staff.
          </p>
          <span className="text-xs text-outline mt-1">
            © {currentYear} CampusPlus. Institutional equipment maintenance portal.
          </span>
        </div>

        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-sans" aria-label="Footer">
          <Link to="/" className="text-on-surface-variant hover:text-primary transition-colors py-1">
            Home
          </Link>
          <Link to="/report" className="text-on-surface-variant hover:text-primary transition-colors py-1">
            Report fault
          </Link>
          <Link to="/track" className="text-on-surface-variant hover:text-primary transition-colors py-1">
            Track status
          </Link>
          <span className="text-outline-variant" aria-hidden="true">|</span>
          <Link to="/privacy" className="text-on-surface-variant hover:text-primary transition-colors py-1">
            Privacy policy
          </Link>
          <Link to="/terms" className="text-on-surface-variant hover:text-primary transition-colors py-1">
            Terms of service
          </Link>
        </nav>
      </div>
    </footer>
  );
}
