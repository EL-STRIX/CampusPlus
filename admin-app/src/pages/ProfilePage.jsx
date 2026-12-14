import { useState } from 'react';
import { AlertCircle, Check, CheckCircle2, Circle, Eye, EyeOff, X } from 'lucide-react';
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
    <div className="animate-fadeIn pb-8">
      {/* Asymmetric 12-Column Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left 5 cols: Account Overview */}
        <div className="lg:col-span-5">
          <Card title="Account overview" bodyClassName="p-6">
            {/* Identity Header */}
            <div className="flex items-center gap-4 pb-5 border-b border-on-background/10">
              <div className="w-14 h-14 rounded-xl bg-primary text-on-primary flex items-center justify-center font-headline font-semibold text-2xl shrink-0">
                {user?.username?.charAt(0).toUpperCase() || 'A'}
              </div>
              <div className="min-w-0">
                <h2 className="font-headline font-semibold text-xl text-on-background capitalize truncate">
                  {user?.username || 'admin'}
                </h2>
                <span className="text-sm font-medium text-primary block mt-0.5">
                  Facilities administrator
                </span>
              </div>
            </div>

            {/* Account Metadata Rows */}
            <dl className="divide-y divide-on-background/10 font-sans pt-1">
              <div className="py-3.5 flex justify-between items-center gap-4">
                <dt className="text-sm text-on-surface-muted font-medium">Username</dt>
                <dd className="font-mono font-semibold text-on-background text-base tabular-nums">
                  @{user?.username || 'admin'}
                </dd>
              </div>

              <div className="py-3.5 flex justify-between items-center gap-4">
                <dt className="text-sm text-on-surface-muted font-medium">Department</dt>
                <dd className="text-[15px] font-medium text-on-background text-right">
                  Campus Facilities &amp; Labs
                </dd>
              </div>

              <div className="py-3.5 flex justify-between items-center gap-4">
                <dt className="text-sm text-on-surface-muted font-medium">Access scope</dt>
                <dd className="text-[15px] font-medium text-on-background text-right">
                  All lab equipment reports
                </dd>
              </div>

              <div className="pt-3.5 flex justify-between items-center gap-4">
                <dt className="text-sm text-on-surface-muted font-medium">Session</dt>
                <dd className="inline-flex items-center gap-2 text-sm font-semibold text-status-resolved bg-emerald-50/80 px-2.5 py-1 rounded-md border border-emerald-200">
                  <span className="w-2 h-2 rounded-full bg-status-resolved" aria-hidden="true" />
                  <span>Active</span>
                </dd>
              </div>
            </dl>
          </Card>
        </div>

        {/* Right 7 cols: Change Password */}
        <div className="lg:col-span-7">
          <Card title="Change password" bodyClassName="p-6">
            {successMsg && (
              <div className="mb-5 px-4 py-3.5 rounded-xl bg-emerald-50/70 border border-status-resolved/25 text-status-resolved text-sm font-medium flex items-center justify-between gap-3 animate-fadeIn">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-[18px] h-[18px] shrink-0" strokeWidth={1.6} />
                  <span>{successMsg}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setSuccessMsg(null)}
                  aria-label="Dismiss success message"
                  className="p-1.5 rounded-md hover:bg-status-resolved/10 transition-colors"
                >
                  <X className="w-4 h-4" strokeWidth={1.6} />
                </button>
              </div>
            )}

            {errorMsg && (
              <div className="mb-5 px-4 py-3.5 rounded-xl bg-red-50/70 border border-status-rejected/25 text-status-rejected text-sm font-medium flex items-center justify-between gap-3 animate-fadeIn">
                <span className="flex items-center gap-2">
                  <AlertCircle className="w-[18px] h-[18px] shrink-0" strokeWidth={1.6} />
                  <span>{errorMsg}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setErrorMsg(null)}
                  aria-label="Dismiss error message"
                  className="p-1.5 rounded-md hover:bg-status-rejected/10 transition-colors"
                >
                  <X className="w-4 h-4" strokeWidth={1.6} />
                </button>
              </div>
            )}

            <form onSubmit={handlePasswordChange} className="space-y-5">
              {/* Current Password */}
              <div>
                <label
                  htmlFor="currentPassword"
                  className="text-sm font-headline font-semibold text-on-background block mb-2"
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
                    className="w-full pl-3.5 pr-11 min-h-[44px] text-[15px] font-sans rounded-lg border border-on-background/15 bg-surface-container-lowest text-on-background shadow-subtle focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-[border-color,box-shadow] placeholder:text-on-surface-muted"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrent(!showCurrent)}
                    aria-label={showCurrent ? 'Hide current password' : 'Show current password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-on-surface-muted hover:text-on-background transition-colors"
                  >
                    {showCurrent ? <EyeOff className="w-[18px] h-[18px]" strokeWidth={1.6} /> : <Eye className="w-[18px] h-[18px]" strokeWidth={1.6} />}
                  </button>
                </div>
              </div>

              {/* New Password */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="newPassword"
                    className="text-sm font-headline font-semibold text-on-background"
                  >
                    New password <span className="text-error">*</span>
                  </label>
                  {newPassword && (
                    <span className="text-sm font-sans text-on-surface-muted">
                      Strength: <span className="font-semibold text-on-background">{strength.label}</span>
                    </span>
                  )}
                </div>
                <div className="relative">
                  <input
                    id="newPassword"
                    type={showNew ? 'text' : 'password'}
                    placeholder="At least 8 characters and 1 number"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                    className="w-full pl-3.5 pr-11 min-h-[44px] text-[15px] font-sans rounded-lg border border-on-background/15 bg-surface-container-lowest text-on-background shadow-subtle focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-[border-color,box-shadow] placeholder:text-on-surface-muted"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNew(!showNew)}
                    aria-label={showNew ? 'Hide new password' : 'Show new password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-on-surface-muted hover:text-on-background transition-colors"
                  >
                    {showNew ? <EyeOff className="w-[18px] h-[18px]" strokeWidth={1.6} /> : <Eye className="w-[18px] h-[18px]" strokeWidth={1.6} />}
                  </button>
                </div>

                {newPassword && (
                  <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden mt-2.5">
                    <div className={`h-full ${strength.color} ${strength.width} transition-[width] duration-300 rounded-full`} />
                  </div>
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="text-sm font-headline font-semibold text-on-background block mb-2"
                >
                  Confirm new password <span className="text-error">*</span>
                </label>
                <div className="relative">
                  <input
                    id="confirmPassword"
                    type={showConfirm ? 'text' : 'password'}
                    placeholder="Re-enter new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    className="w-full pl-3.5 pr-11 min-h-[44px] text-[15px] font-sans rounded-lg border border-on-background/15 bg-surface-container-lowest text-on-background shadow-subtle focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-[border-color,box-shadow] placeholder:text-on-surface-muted"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    aria-label={showConfirm ? 'Hide confirmation password' : 'Show confirmation password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-on-surface-muted hover:text-on-background transition-colors"
                  >
                    {showConfirm ? <EyeOff className="w-[18px] h-[18px]" strokeWidth={1.6} /> : <Eye className="w-[18px] h-[18px]" strokeWidth={1.6} />}
                  </button>
                </div>
              </div>

              {/* Password Requirements */}
              <div className="p-4 rounded-xl bg-surface-container-low border border-on-background/10">
                <span className="text-[13px] font-headline font-semibold text-on-surface-muted block mb-2.5">
                  Password rules
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-sm">
                  <div className={`flex items-center gap-2 ${hasMinLength ? 'text-status-resolved font-semibold' : 'text-on-surface-variant'}`}>
                    {hasMinLength ? <Check className="w-4 h-4 shrink-0" strokeWidth={2} /> : <Circle className="w-4 h-4 shrink-0" strokeWidth={1.6} />}
                    <span>8+ characters</span>
                  </div>
                  <div className={`flex items-center gap-2 ${hasNumber ? 'text-status-resolved font-semibold' : 'text-on-surface-variant'}`}>
                    {hasNumber ? <Check className="w-4 h-4 shrink-0" strokeWidth={2} /> : <Circle className="w-4 h-4 shrink-0" strokeWidth={1.6} />}
                    <span>1+ number</span>
                  </div>
                  <div className={`flex items-center gap-2 ${passwordsMatch ? 'text-status-resolved font-semibold' : 'text-on-surface-variant'}`}>
                    {passwordsMatch ? <Check className="w-4 h-4 shrink-0" strokeWidth={2} /> : <Circle className="w-4 h-4 shrink-0" strokeWidth={1.6} />}
                    <span>Matches</span>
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
    </div>
  );
}
