import PropTypes from 'prop-types';
import { Menu } from 'lucide-react';
import { useAuth } from '../context/useAuth';

export default function AdminHeader({ title, onMenuToggle }) {
  const { user } = useAuth();

  return (
    <header className="h-16 flex items-center justify-between px-6 border-b border-on-background/10 bg-surface-container-lowest sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuToggle}
          className="lg:hidden min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-on-background hover:bg-surface-container-low transition-colors"
          aria-label="Toggle navigation sidebar"
        >
          <Menu className="w-5 h-5" strokeWidth={1.75} />
        </button>
        <h1 className="font-headline font-semibold text-2xl text-on-background tracking-tight">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <span className="hidden sm:inline text-base font-mono font-semibold text-on-background">
          @{user?.username || 'admin'}
        </span>
        <div className="w-10 h-10 rounded-lg bg-primary text-on-primary flex items-center justify-center font-headline font-semibold text-base">
          {user?.username?.charAt(0).toUpperCase() || 'A'}
        </div>
      </div>
    </header>
  );
}

AdminHeader.propTypes = {
  title: PropTypes.string.isRequired,
  onMenuToggle: PropTypes.func.isRequired,
};
