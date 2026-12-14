import { useState } from 'react';
import { Navigate, useNavigate, useLocation } from 'react-router-dom';
import { AlertCircle, Check, CheckCircle2, Eye, EyeOff, Wrench } from 'lucide-react';
import { useAuth } from '../context/useAuth';
import Button from '../components/Button';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isAuthenticated } = useAuth();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const fromTarget = `${location.state?.from?.pathname || '/'}${location.state?.from?.search || ''}`;

  // If already authenticated, redirect declaratively preserving filters/search
  if (isAuthenticated) {
    return <Navigate to={fromTarget} replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!username.trim() || !password) {
      setError('Please enter both username and password.');
      return;
    }

    try {
      setSubmitting(true);
      await login(username.trim(), password);
      navigate(fromTarget, { replace: true });
    } catch (err) {
      setError(err.message || 'Invalid username or password.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center font-sans text-on-background bg-background p-4 sm:p-6">
      <div className="w-full max-w-4xl bg-surface-container-lowest rounded-2xl shadow-card border border-on-background/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12 animate-fadeIn">
        {/* Left Brand Panel */}
        <div className="lg:col-span-5 bg-primary text-on-primary p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8">
          {/* Logo Lockup */}
          <div className="flex items-center gap-3">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" className="shrink-0" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" rx="5" fill="#ffffff" fillOpacity="0.14" stroke="#ffffff" strokeOpacity="0.3" />
              <path
                d="M12 7v10M7 12h10"
                stroke="#ffffff"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
            </svg>
            <div className="flex flex-col leading-none">
              <span className="font-headline text-[22px] font-semibold tracking-tight text-white">
                CampusPlus
              </span>
              <span className="text-[13px] font-mono font-medium text-white/75 mt-1">
                Admin
              </span>
            </div>
          </div>

          {/* Anchor Statement */}
          <div className="space-y-2.5 animate-stagger-1">
            <h1 className="font-headline font-semibold text-2xl sm:text-[28px] text-white tracking-tight leading-snug">
              Campus equipment maintenance console
            </h1>
            <p className="text-[15px] text-white/80 leading-relaxed">
              Review flagged faults, merge duplicate submissions, and update repair stages.
            </p>
          </div>

          {/* Live Connected Workflow Signature (desktop) */}
          <div className="hidden lg:grid grid-cols-[1fr_22px_1fr_22px_1fr] items-center pt-5 border-t border-white/15 animate-stagger-2">
            <div className="rounded-lg bg-white/[0.08] border border-white/15 px-3 py-2.5 transition-colors hover:bg-white/[0.12]">
              <div className="flex items-center justify-between text-white/75 mb-1">
                <Check className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                <span className="font-mono text-[11px] tabular-nums">01</span>
              </div>
              <span className="text-xs font-headline font-semibold text-white block">Filed</span>
            </div>

            <svg viewBox="0 0 22 16" className="w-full h-4 overflow-visible" preserveAspectRatio="none" aria-hidden="true">
              <line x1="0" y1="8" x2="22" y2="8" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
              <line x1="0" y1="8" x2="22" y2="8" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" className="diagram-trace" />
            </svg>

            <div className="rounded-lg bg-white/[0.08] border border-white/15 px-3 py-2.5 transition-colors hover:bg-white/[0.12]">
              <div className="flex items-center justify-between text-white/75 mb-1">
                <Wrench className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-[11px] tabular-nums">02</span>
              </div>
              <span className="text-xs font-headline font-semibold text-white block">Repair</span>
            </div>

            <svg viewBox="0 0 22 16" className="w-full h-4 overflow-visible" preserveAspectRatio="none" aria-hidden="true">
              <line x1="0" y1="8" x2="22" y2="8" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
              <line x1="0" y1="8" x2="22" y2="8" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" className="diagram-trace diagram-trace-delay-1" />
            </svg>

            <div className="rounded-lg bg-white/[0.08] border border-white/15 px-3 py-2.5 transition-colors hover:bg-white/[0.12]">
              <div className="flex items-center justify-between text-white/75 mb-1">
                <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono text-[11px] tabular-nums">03</span>
              </div>
              <span className="text-xs font-headline font-semibold text-white block">Resolved</span>
            </div>
          </div>
        </div>

        {/* Right Sign-In Form */}
        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center animate-stagger-2">
          <div className="mb-6">
            <h2 className="font-headline font-semibold text-2xl sm:text-[26px] text-on-background tracking-tight">
              Sign in
            </h2>
            <p className="font-sans text-[15px] text-on-surface-variant mt-1">
              Enter your administrator credentials
            </p>
          </div>

          {error && (
            <div className="mb-5 px-4 py-3.5 rounded-xl bg-red-50/70 border border-status-rejected/25 text-status-rejected text-sm font-medium flex items-start gap-2.5 animate-fadeIn">
              <AlertCircle className="w-[18px] h-[18px] shrink-0 mt-0.5" strokeWidth={1.6} aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="username"
                className="text-sm font-headline font-semibold text-on-background block mb-2"
              >
                Username <span className="text-error">*</span>
              </label>
              <input
                id="username"
                name="username"
                type="text"
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                autoFocus
                className="w-full px-3.5 min-h-[46px] rounded-lg border border-on-background/15 bg-surface-container-lowest text-[15px] font-sans text-on-background shadow-subtle placeholder:text-on-surface-muted hover:border-on-background/30 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-[border-color,box-shadow]"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="text-sm font-headline font-semibold text-on-background block mb-2"
              >
                Password <span className="text-error">*</span>
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full pl-3.5 pr-11 min-h-[46px] rounded-lg border border-on-background/15 bg-surface-container-lowest text-[15px] font-sans text-on-background shadow-subtle placeholder:text-on-surface-muted hover:border-on-background/30 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-[border-color,box-shadow]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-on-surface-muted hover:text-on-background transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-[18px] h-[18px]" strokeWidth={1.6} />
                  ) : (
                    <Eye className="w-[18px] h-[18px]" strokeWidth={1.6} />
                  )}
                </button>
              </div>
            </div>

            <div className="pt-1">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                loading={submitting}
                className="w-full"
              >
                Sign in to console
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
