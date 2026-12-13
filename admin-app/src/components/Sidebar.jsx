import { Link, useLocation } from 'react-router-dom';
import PropTypes from 'prop-types';
import {
  LayoutGrid,
  ClipboardList,
  AlertTriangle,
  User,
  LogOut,
  X,
} from 'lucide-react';
import { useAuth } from '../context/useAuth';

export default function Sidebar({ mobileOpen = false, setMobileOpen = () => {} }) {
  const location = useLocation();
  const { logout, user } = useAuth();

  const primaryNav = [
    { name: 'Dashboard', path: '/', icon: LayoutGrid },
    { name: 'All reports', path: '/reports', icon: ClipboardList },
    { name: 'Needs review', path: '/needs-review', icon: AlertTriangle },
  ];

  const accountNav = [
    { name: 'Admin profile', path: '/profile', icon: User },
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const handleNavClick = () => {
    if (mobileOpen) setMobileOpen(false);
  };

  const renderNavLink = (item) => {
    const active = isActive(item.path);
    const Icon = item.icon;
    return (
      <Link
        key={item.path}
        to={item.path}
        onClick={handleNavClick}
        aria-current={active ? 'page' : undefined}
        className={`relative flex items-center gap-3 px-3 h-11 rounded-lg font-headline text-base transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 ${
          active
            ? 'bg-primary/[0.09] text-primary font-semibold ring-1 ring-inset ring-primary/15'
            : 'text-on-background/80 font-medium hover:bg-surface-container-low hover:text-on-background'
        }`}
      >
        {active && (
          <span
            className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r bg-primary"
            aria-hidden="true"
          />
        )}
        <Icon
          className={`w-[19px] h-[19px] shrink-0 ${active ? 'text-primary' : 'text-on-surface-muted'}`}
          strokeWidth={active ? 1.75 : 1.5}
          aria-hidden="true"
        />
        <span className="truncate">{item.name}</span>
      </Link>
    );
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-xs z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-surface-container-lowest border-r border-on-background/10 flex flex-col transition-transform duration-200 lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0 shadow-modal' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-on-background/10 shrink-0">
          <Link
            to="/"
            onClick={handleNavClick}
            className="flex items-center gap-3 text-on-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded-md"
          >
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" className="shrink-0" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" rx="5" fill="#004349" />
              <path
                d="M12 7v10M7 12h10"
                stroke="#ffffff"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
            </svg>
            <div className="flex flex-col leading-none">
              <span className="font-headline text-[22px] font-semibold tracking-tight text-on-background">
                CampusPlus
              </span>
              <span className="text-[13px] font-mono font-semibold text-primary mt-1">
                Admin
              </span>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation"
            className="lg:hidden min-w-[38px] min-h-[38px] flex items-center justify-center rounded-lg text-on-surface-variant hover:bg-surface-container transition-colors"
          >
            <X className="w-[18px] h-[18px]" strokeWidth={1.6} />
          </button>
        </div>

        {/* Navigation Cluster */}
        <nav className="flex-1 overflow-y-auto px-3.5 py-5" aria-label="Admin navigation">
          <div>
            <div className="px-3 pb-2 text-[13px] font-headline font-semibold text-on-surface-muted">
              Operations
            </div>
            <div className="space-y-1">
              {primaryNav.map(renderNavLink)}
            </div>
          </div>

          <div className="mt-6">
            <div className="px-3 pb-2 text-[13px] font-headline font-semibold text-on-surface-muted">
              Account
            </div>
            <div className="space-y-1">
              {accountNav.map(renderNavLink)}
            </div>
          </div>
        </nav>

        {/* Session & Sign-Out Footer */}
        <div className="p-3.5 border-t border-on-background/10 shrink-0 space-y-2">
          <div className="px-3 py-2 flex items-center justify-between gap-2">
            <span className="text-sm font-sans font-medium text-on-surface-variant">
              Signed in
            </span>
            <span className="text-base font-mono font-semibold text-on-background truncate">
              @{user?.username || 'admin'}
            </span>
          </div>
          <button
            type="button"
            onClick={logout}
            className="w-full flex items-center gap-3 px-3 h-11 rounded-lg font-headline text-base font-medium text-on-background/80 hover:text-error hover:bg-red-50/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error/30"
          >
            <LogOut className="w-[19px] h-[19px] shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <span>Sign out</span>
          </button>
        </div>
      </aside>
    </>
  );
}

Sidebar.propTypes = {
  mobileOpen: PropTypes.bool,
  setMobileOpen: PropTypes.func,
};
