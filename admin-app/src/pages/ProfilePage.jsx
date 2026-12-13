import { useState } from 'react';
import { Check, Circle, Eye, EyeOff, X } from 'lucide-react';
import { useAuth } from '../context/useAuth';
import Card from '../components/Card';
import Button from '../components/Button';

export default function ProfilePage() {
  const { user, changePassword } = useAuth();

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [successMsg, setSuccessMsg] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  // Password validation checks
  const hasMinLength = newPassword.length >= 8;
  const hasNumber = /\d/.test(newPassword);
  const passwordsMatch = newPassword.length > 0 && newPassword === confirmPassword;

  const getPasswordStrength = () => {
    let score = 0;
    if (newPassword.length >= 8) score++;
    if (newPassword.length >= 10) score++;
    if (/\d/.test(newPassword)) score++;
    if (/[A-Z]/.test(newPassword)) score++;
    if (/[!@#$%^&*(),.?":{}|<>]/.test(newPassword)) score++;

    if (score <= 2) return { label: 'Weak', color: 'bg-status-rejected', width: 'w-1/3' };
    if (score <= 4) return { label: 'Good', color: 'bg-status-in-progress', width: 'w-2/3' };
    return { label: 'Strong', color: 'bg-status-resolved', width: 'w-full' };
  };

  const strength = getPasswordStrength();

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!currentPassword || !newPassword || !confirmPassword) {
      setErrorMsg('All fields are required.');
      return;
    }

    if (!hasMinLength || !hasNumber) {
      setErrorMsg('New password must be at least 8 characters long and contain at least 1 number.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMsg('New passwords do not match. Please verify.');
      return;
    }

    try {
      setUpdating(true);
      const res = await changePassword(currentPassword, newPassword);
      setSuccessMsg(res?.message || 'Password successfully updated.');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      setErrorMsg(err.message || 'Failed to update password. Please check your current password.');
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-10">
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-headline font-semibold text-on-background tracking-tight">
          Admin profile &amp; security
        </h2>
        <p className="text-sm font-sans text-on-surface-variant mt-1">
          Manage your administrator credentials and review active console permissions.
        </p>
      </div>

      {/* 2 Equal Columns Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* Left Column: Account Overview */}
        <Card
          title="Account overview"
          subtitle="Signed-in administrator details"
          className="h-full flex flex-col"
          bodyClassName="flex-1 flex flex-col justify-between p-6"
        >
          {/* Header Identity */}
          <div className="flex items-center gap-4 pb-5 border-b border-on-background/10">
            <div className="w-14 h-14 rounded-xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center font-headline font-semibold text-xl shrink-0">
              {user?.username?.charAt(0).toUpperCase() || 'A'}
            </div>
            <div className="min-w-0">
              <h3 className="font-headline font-semibold text-lg text-on-background capitalize truncate">
                {user?.username || 'admin'}
              </h3>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-primary mt-0.5">
                Facilities administrator
              </span>
            </div>
          </div>

          {/* Account Metadata Rows */}
          <dl className="flex-1 flex flex-col justify-around py-4 divide-y divide-on-background/10 text-xs font-sans">
            <div className="py-3.5 flex justify-between items-center gap-4">
              <dt className="text-on-surface-muted font-medium">Username</dt>
              <dd className="font-mono font-semibold text-on-background text-sm">
                @{user?.username || 'admin'}
              </dd>
            </div>

            <div className="py-3.5 flex justify-between items-center gap-4">
              <dt className="text-on-surface-muted font-medium">Department</dt>
              <dd className="font-medium text-on-background text-right">
                Campus Facilities &amp; Labs
              </dd>
            </div>

            <div className="py-3.5 flex justify-between items-center gap-4">
              <dt className="text-on-surface-muted font-medium">Access scope</dt>
              <dd className="font-medium text-on-background text-right">
                All lab equipment reports
              </dd>
            </div>

            <div className="py-3.5 flex justify-between items-center gap-4">
              <dt className="text-on-surface-muted font-medium">Session status</dt>
              <dd className="inline-flex items-center gap-1.5 font-medium text-status-resolved bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200">
                <span className="w-1.5 h-1.5 rounded-full bg-status-resolved" />
                <span>Active</span>
              </dd>
            </div>
          </dl>

          <div className="pt-4 border-t border-on-background/10">
            <span className="text-xs font-sans text-on-surface-muted">
              Authenticated with full administrative permissions.
            </span>
          </div>
        </Card>

        {/* Right Column: Change Password */}
        <Card
          title="Change password"
          subtitle="Update your administrator login password"
          className="h-full flex flex-col"
          bodyClassName="flex-1 flex flex-col justify-between p-6"
        >
          {successMsg && (
            <div className="mb-5 p-3.5 rounded-xl bg-emerald-50 border border-status-resolved/30 text-status-resolved text-xs font-medium flex items-center justify-between gap-3 animate-fadeIn">
              <span>{successMsg}</span>
              <button
                type="button"
                onClick={() => setSuccessMsg(null)}
                aria-label="Dismiss success message"
                className="p-1 rounded hover:bg-emerald-100 transition-colors"
              >
                <X className="w-3.5 h-3.5" strokeWidth={1.75} />
              </button>
            </div>
          )}

          {errorMsg && (
            <div className="mb-5 p-3.5 rounded-xl bg-red-50 border border-status-rejected/30 text-status-rejected text-xs font-medium flex items-center justify-between gap-3 animate-fadeIn">
              <span>{errorMsg}</span>
              <button
                type="button"
                onClick={() => setErrorMsg(null)}
                aria-label="Dismiss error message"
                className="p-1 rounded hover:bg-red-100 transition-colors"
              >
                <X className="w-3.5 h-3.5" strokeWidth={1.75} />
              </button>
            </div>
          )}

          <form onSubmit={handlePasswordChange} className="space-y-4">
            {/* Current Password */}
            <div>
              <label
                htmlFor="currentPassword"
                className="text-xs font-headline font-medium text-on-background block mb-1.5"
              >
                Current password <span className="text-error">*</span>
              </label>
              <div className="relative">
                <input
                  id="currentPassword"
                  type={showCurrent ? 'text' : 'password'}
                  placeholder="Enter current password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  required
                  className="w-full pl-3.5 pr-10 min-h-[42px] text-sm font-sans rounded-lg border border-on-background/15 bg-surface-container-lowest shadow-subtle focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-[border-color,box-shadow]"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrent(!showCurrent)}
                  aria-label={showCurrent ? 'Hide current password' : 'Show current password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded text-on-surface-muted hover:text-on-background transition-colors"
                >
                  {showCurrent ? <EyeOff className="w-4 h-4" strokeWidth={1.75} /> : <Eye className="w-4 h-4" strokeWidth={1.75} />}
                </button>
              </div>
            </div>

            {/* New Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="newPassword"
                  className="text-xs font-headline font-medium text-on-background"
                >
                  New password <span className="text-error">*</span>
                </label>
                {newPassword && (
                  <span className="text-xs font-sans text-on-surface-muted">
                    Strength: <span className="font-medium text-on-background">{strength.label}</span>
                  </span>
                )}
              </div>
              <div className="relative">
                <input
                  id="newPassword"
                  type={showNew ? 'text' : 'password'}
                  placeholder="Min. 8 characters with at least 1 number"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  className="w-full pl-3.5 pr-10 min-h-[42px] text-sm font-sans rounded-lg border border-on-background/15 bg-surface-container-lowest shadow-subtle focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-[border-color,box-shadow]"
                />
                <button
                  type="button"
                  onClick={() => setShowNew(!showNew)}
                  aria-label={showNew ? 'Hide new password' : 'Show new password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded text-on-surface-muted hover:text-on-background transition-colors"
                >
                  {showNew ? <EyeOff className="w-4 h-4" strokeWidth={1.75} /> : <Eye className="w-4 h-4" strokeWidth={1.75} />}
                </button>
              </div>

              {newPassword && (
                <div className="w-full h-1.5 bg-surface-container rounded-full overflow-hidden mt-2">
                  <div className={`h-full ${strength.color} ${strength.width} transition-[width] duration-300 rounded-full`} />
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="text-xs font-headline font-medium text-on-background block mb-1.5"
              >
                Confirm new password <span className="text-error">*</span>
              </label>
              <div className="relative">
                <input
                  id="confirmPassword"
                  type={showConfirm ? 'text' : 'password'}
                  placeholder="Re-type new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="w-full pl-3.5 pr-10 min-h-[42px] text-sm font-sans rounded-lg border border-on-background/15 bg-surface-container-lowest shadow-subtle focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-[border-color,box-shadow]"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  aria-label={showConfirm ? 'Hide confirmation password' : 'Show confirmation password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded text-on-surface-muted hover:text-on-background transition-colors"
                >
                  {showConfirm ? <EyeOff className="w-4 h-4" strokeWidth={1.75} /> : <Eye className="w-4 h-4" strokeWidth={1.75} />}
                </button>
              </div>
            </div>

            {/* Password Requirements */}
            <div className="p-3.5 rounded-xl bg-surface-container-low border border-on-background/10 text-xs">
              <span className="font-headline font-medium text-on-surface-muted block mb-2">
                Password requirements
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className={`flex items-center gap-1.5 ${hasMinLength ? 'text-status-resolved font-medium' : 'text-on-surface-variant'}`}>
                  {hasMinLength ? <Check className="w-3.5 h-3.5 shrink-0" strokeWidth={2} /> : <Circle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />}
                  <span>At least 8 characters</span>
                </div>
                <div className={`flex items-center gap-1.5 ${hasNumber ? 'text-status-resolved font-medium' : 'text-on-surface-variant'}`}>
                  {hasNumber ? <Check className="w-3.5 h-3.5 shrink-0" strokeWidth={2} /> : <Circle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />}
                  <span>At least 1 number</span>
                </div>
                <div className={`flex items-center gap-1.5 ${passwordsMatch ? 'text-status-resolved font-medium' : 'text-on-surface-variant'}`}>
                  {passwordsMatch ? <Check className="w-3.5 h-3.5 shrink-0" strokeWidth={2} /> : <Circle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />}
                  <span>Passwords match</span>
                </div>
              </div>
            </div>

            <div className="pt-1">
              <Button
                type="submit"
                variant="primary"
                size="md"
                loading={updating}
                disabled={updating || !hasMinLength || !hasNumber || !passwordsMatch}
              >
                Update password
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
