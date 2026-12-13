import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';
import { useAuth } from '../context/useAuth';
import Button from '../components/Button';
import { Input } from '../components/FormField';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isAuthenticated } = useAuth();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  // If already authenticated, redirect immediately
  if (isAuthenticated) {
    const from = location.state?.from?.pathname || '/';
    navigate(from, { replace: true });
    return null;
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
      const from = location.state?.from?.pathname || '/';
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || 'Invalid username or password.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center font-sans text-on-background bg-background p-4">
      <div className="w-full max-w-[420px] animate-fadeIn">
        <div className="bg-surface-container-lowest rounded-2xl shadow-card border border-on-background/10 overflow-hidden">
          {/* Header */}
          <div className="p-6 sm:p-8 border-b border-on-background/10">
            <div className="flex items-center gap-2.5 mb-5">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" fill="#004349" />
                <path
                  d="M12 7v10M7 12h10"
                  stroke="#ffffff"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <span className="font-headline font-semibold text-base text-on-background tracking-tight">
                CampusPlus
              </span>
            </div>

            <h1 className="font-headline font-semibold text-2xl text-on-background tracking-tight">
              Facilities Admin Console
            </h1>
            <p className="font-sans text-sm text-on-surface-variant mt-1">
              Sign in to manage equipment tickets and repair status.
            </p>
          </div>

          {/* Form Body */}
          <div className="p-6 sm:p-8">
            {error && (
              <div className="mb-5 p-3.5 rounded-xl bg-red-50 border border-status-rejected/25 text-status-rejected text-xs font-medium flex items-start gap-2.5 animate-fadeIn">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <Input
                label="Username"
                id="username"
                name="username"
                placeholder="Enter admin username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                autoFocus
              />

              <Input
                label="Password"
                id="password"
                name="password"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <div className="pt-2">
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

        <p className="mt-5 text-center font-sans text-xs text-on-surface-muted">
          CampusPlus Maintenance Management System
        </p>
      </div>
    </div>
  );
}
