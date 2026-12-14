import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Button from './Button';

function BrandMark() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" fill="#004349" />
      <path
        d="M12 7v10M7 12h10"
        stroke="#ffffff"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Header() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  const navItems = [
    { to: '/', label: 'Home', active: isActive('/') },
    { to: '/report', label: 'Report fault', active: isActive('/report') },
    {
      to: '/track',
      label: 'Track status',
      active: location.pathname.startsWith('/track'),
    },
  ];

  return (
    <header className="bg-surface-container-lowest/95 sticky top-0 w-full backdrop-blur-md border-b border-on-background/10 z-50">
      <div className="flex justify-between items-center h-16 px-gutter max-w-container-max mx-auto">
        <Link
          to="/"
          className="flex items-center gap-2.5 font-headline text-[21px] font-semibold tracking-tight text-on-background hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded-lg py-1"
        >
          <BrandMark />
          <span>CampusPlus</span>
        </Link>

        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`relative py-2 text-sm font-sans transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded ${
                item.active
                  ? 'text-primary font-medium'
                  : 'text-on-surface-variant hover:text-on-background'
              }`}
            >
              {item.label}
              {item.active && (
                <span className="absolute inset-x-0 -bottom-[17px] h-0.5 bg-primary" />
              )}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link to="/report">
            <Button variant="primary" size="md">
              Report an issue
            </Button>
          </Link>
        </div>

        <div className="flex md:hidden items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="w-11 h-11 inline-flex items-center justify-center rounded-lg text-on-surface hover:bg-surface-container-low transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" strokeWidth={1.5} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-surface-container-lowest border-b border-on-background/10 px-gutter py-4 flex flex-col gap-1 shadow-card animate-fadeIn">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3 min-h-[44px] flex items-center rounded-lg font-sans text-sm transition-colors ${
                item.active
                  ? 'bg-primary/10 text-primary font-medium'
                  : 'text-on-surface hover:bg-surface-container-low'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-3 mt-1 border-t border-on-background/10">
            <Link
              to="/report"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full block"
            >
              <Button variant="primary" size="md" className="w-full">
                Report an issue
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
