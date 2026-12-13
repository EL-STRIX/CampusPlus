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

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutGrid },
    { name: 'All reports', path: '/reports', icon: ClipboardList },
    { name: 'Needs review', path: '/needs-review', icon: AlertTriangle },
    { name: 'Admin profile', path: '/profile', icon: User },
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const handleNavClick = () => {
    if (mobileOpen) setMobileOpen(false);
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
        <div className="h-16 flex items-center justify-between px-5 border-b border-on-background/10">
          <Link
            to="/"
            onClick={handleNavClick}
            className="flex items-center gap-2.5 font-headline text-lg font-semibold text-on-background tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded-md"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation"
            className="lg:hidden min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-on-surface-variant hover:bg-surface-container transition-colors"
          >
            <X className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>

        {/* Navigation Cluster */}
        <nav className="flex-1 overflow-y-auto py-5 px-3 space-y-1" aria-label="Admin navigation">
          <div className="px-3 pb-2 text-xs font-headline font-medium text-on-surface-muted">
            Console
          </div>
          {navItems.map((item) => {
            const active = isActive(item.path);
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={handleNavClick}
                className={`flex items-center gap-3 px-3 min-h-[38px] rounded-lg font-headline text-sm font-medium transition-colors duration-150 ${
                  active
                    ? 'bg-primary text-on-primary shadow-subtle'
                    : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-background'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${active ? 'text-white/90' : 'text-on-surface-muted'}`}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* User Info & Logout Footer */}
        <div className="p-4 border-t border-on-background/10 bg-surface-container-low/40">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-headline font-semibold text-xs shrink-0">
                {user?.username?.charAt(0).toUpperCase() || 'A'}
              </div>
              <div className="min-w-0">
                <span className="font-headline font-semibold text-xs text-on-background block truncate">
                  {user?.username || 'Administrator'}
                </span>
                <span className="text-[11px] text-on-surface-muted block truncate">
                  Facilities desk
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={logout}
              title="Sign out"
              aria-label="Sign out"
              className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-on-surface-muted hover:text-error hover:bg-red-50 transition-colors"
            >
              <LogOut className="w-4 h-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

Sidebar.propTypes = {
  mobileOpen: PropTypes.bool,
  setMobileOpen: PropTypes.func,
};
