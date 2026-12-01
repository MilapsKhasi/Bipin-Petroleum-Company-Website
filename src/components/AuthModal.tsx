import { useState, useEffect, type FormEvent } from 'react';
import {
  X,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  LogOut,
  Loader2,
  ArrowLeft,
  KeyRound,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { COMPANY_INFO } from '../data/siteData';
import { BrandMark } from './BrandMark';

export type AuthModalMode = 'signin' | 'signup' | 'forgot' | 'recovery' | 'account';

interface AuthModalProps {
  mode: AuthModalMode | null;
  onChangeMode: (nextMode: AuthModalMode) => void;
  onClose: () => void;
}

export function AuthModal({ mode, onChangeMode, onClose }: AuthModalProps) {
  const {
    user,
    isConfigured,
    signIn,
    signUp,
    signOut,
    resetPassword,
    updatePassword,
    updateProfile,
    clearRecoveryMode,
  } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordEditor, setShowPasswordEditor] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const isOpen = mode !== null;

  // Reset transient feedback and password fields when mode opens/switches
  useEffect(() => {
    setPassword('');
    setConfirmPassword('');
    setShowPassword(false);
    setShowPasswordEditor(false);
    setErrorMessage(null);
    setSuccessMessage(null);

    if (mode === 'account' && user) {
      const metadata = user.user_metadata as
        | { full_name?: string; company_name?: string }
        | undefined;
      setFullName(typeof metadata?.full_name === 'string' ? metadata.full_name : '');
      setCompanyName(
        typeof metadata?.company_name === 'string' ? metadata.company_name : '',
      );
    }
  }, [mode, user]);

  // Body scroll lock & Escape dismissal while modal is open
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (mode === 'recovery') {
          clearRecoveryMode();
        }
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, mode, clearRecoveryMode, onClose]);

  if (!isOpen || !mode) {
    return null;
  }

  const handleClose = () => {
    setPassword('');
    setConfirmPassword('');
    if (mode === 'recovery') {
      clearRecoveryMode();
    }
    onClose();
  };

  const handleSignInSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);
    setSubmitting(true);

    const result = await signIn(email, password);
    setSubmitting(false);
    setPassword('');

    if (result.error) {
      setErrorMessage(result.error);
      return;
    }

    onClose();
  };

  const handleSignUpSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    const result = await signUp({
      email,
      password,
      fullName,
      companyName,
    });
    setSubmitting(false);
    setPassword('');
    setConfirmPassword('');

    if (result.error) {
      setErrorMessage(result.error);
      return;
    }

    if (result.requiresEmailConfirmation) {
      setSuccessMessage(
        'Account created. Please check your inbox and confirm your email address before signing in.',
      );
      return;
    }

    onClose();
  };

  const handleForgotSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);
    setSubmitting(true);

    const result = await resetPassword(email);
    setSubmitting(false);

    if (result.error) {
      setErrorMessage(result.error);
      return;
    }

    setSuccessMessage(
      'If an account exists for that email address, a password reset link has been sent.',
    );
  };

  const handleRecoverySubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    const result = await updatePassword(password);
    setSubmitting(false);
    setPassword('');
    setConfirmPassword('');

    if (result.error) {
      setErrorMessage(result.error);
      return;
    }

    setSuccessMessage('Your password has been updated.');
    setTimeout(() => {
      onClose();
    }, 900);
  };

  const handleProfileSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);
    setSubmitting(true);

    const result = await updateProfile({ fullName, companyName });
    setSubmitting(false);

    if (result.error) {
      setErrorMessage(result.error);
      return;
    }

    setSuccessMessage('Account details updated.');
  };

  const handleInlinePasswordChange = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    const result = await updatePassword(password);
    setSubmitting(false);
    setPassword('');
    setConfirmPassword('');

    if (result.error) {
      setErrorMessage(result.error);
      return;
    }

    setShowPasswordEditor(false);
    setSuccessMessage('Password updated successfully.');
  };

  const handleSignOutClick = async () => {
    setErrorMessage(null);
    setSubmitting(true);
    const result = await signOut();
    setSubmitting(false);

    if (result.error) {
      setErrorMessage(result.error);
      return;
    }

    onClose();
  };

  const modalTitle =
    mode === 'signin'
      ? 'Client Sign In'
      : mode === 'signup'
        ? 'Create Client Account'
        : mode === 'forgot'
          ? 'Reset Password'
          : mode === 'recovery'
            ? 'Set New Password'
            : 'Client Account';

  const modalSubtitle =
    mode === 'signin'
      ? `Sign in to your ${COMPANY_INFO.brandName} account.`
      : mode === 'signup'
        ? 'Register for faster inquiry follow-ups and account access.'
        : mode === 'forgot'
          ? 'Enter your business email to receive a password reset link.'
          : mode === 'recovery'
            ? 'Choose a new password for your account.'
            : `Signed in under ${COMPANY_INFO.brandName}.`;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 bg-[#161411]/50 backdrop-blur-[6px]"
      role="presentation"
      onClick={handleClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-[440px] max-h-[calc(100dvh-2rem)] overflow-y-auto bg-white border border-[#DED5C7] rounded-[10px] shadow-[0_24px_60px_rgba(22,20,17,0.28)]"
      >
        {/* Subtle corporate top accent rule */}
        <div className="h-[3px] bg-[#845F2B]" aria-hidden="true" />

        {/* Header */}
        <div className="px-6 pt-5 pb-4 flex items-start justify-between gap-4 border-b border-[#EFE9DF]">
          <div className="flex items-center gap-3 min-w-0">
            <BrandMark size={36} variant="light" />
            <div className="min-w-0">
              <h2
                id="auth-modal-title"
                className="font-display text-[17px] font-semibold tracking-[-0.01em] text-[#161513] leading-snug"
              >
                {modalTitle}
              </h2>
              <p className="mt-0.5 text-[12.5px] text-[#6E685F] leading-snug">
                {modalSubtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close dialog"
            className="inline-flex items-center justify-center w-9 h-9 rounded-[6px] text-[#5E584F] hover:text-[#161513] hover:bg-[#F6F2EB] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        {/* Mode Switcher Tabs (Sign In / Create Account) */}
        {(mode === 'signin' || mode === 'signup') && (
          <div
            role="tablist"
            aria-label="Authentication mode"
            className="px-6 flex items-center gap-6 border-b border-[#EFE9DF] bg-[#FAF8F4]/60"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signin'}
              onClick={() => onChangeMode('signin')}
              className={`relative py-3 text-[13.5px] font-medium transition-colors cursor-pointer ${
                mode === 'signin'
                  ? 'text-[#845F2B] font-semibold'
                  : 'text-[#6E685F] hover:text-[#1A1815]'
              }`}
            >
              Sign In
              <span
                className={`absolute inset-x-0 bottom-0 h-[2px] bg-[#845F2B] transition-opacity ${
                  mode === 'signin' ? 'opacity-100' : 'opacity-0'
                }`}
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signup'}
              onClick={() => onChangeMode('signup')}
              className={`relative py-3 text-[13.5px] font-medium transition-colors cursor-pointer ${
                mode === 'signup'
                  ? 'text-[#845F2B] font-semibold'
                  : 'text-[#6E685F] hover:text-[#1A1815]'
              }`}
            >
              Create Account
              <span
                className={`absolute inset-x-0 bottom-0 h-[2px] bg-[#845F2B] transition-opacity ${
                  mode === 'signup' ? 'opacity-100' : 'opacity-0'
                }`}
                aria-hidden="true"
              />
            </button>
          </div>
        )}

        {/* Body */}
        <div className="p-6 space-y-4">
          {!isConfigured && (
            <div
              role="alert"
              className="p-3.5 rounded-[6px] bg-[#FAF6EF] border border-[#DFC9A6] flex items-start gap-2.5 text-[13px] text-[#4B463F]"
            >
              <AlertCircle
                className="w-4 h-4 text-[#845F2B] shrink-0 mt-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <p className="leading-relaxed">
                Supabase authentication is awaiting environment configuration. Add{' '}
                <code className="text-[12px] font-semibold text-[#161513]">
                  VITE_SUPABASE_URL
                </code>{' '}
                and{' '}
                <code className="text-[12px] font-semibold text-[#161513]">
                  VITE_SUPABASE_ANON_KEY
                </code>{' '}
                in your app Secrets settings to enable sign-in.
              </p>
            </div>
          )}

          {errorMessage && (
            <div
              role="alert"
              className="p-3.5 rounded-[6px] bg-[#FDF5F4] border border-[#EBC6C1] flex items-start gap-2.5 text-[13px] text-[#9A2E22]"
            >
              <AlertCircle
                className="w-4 h-4 shrink-0 mt-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <p className="leading-relaxed">{errorMessage}</p>
            </div>
          )}

          {successMessage && (
            <div
              role="status"
              aria-live="polite"
              className="p-3.5 rounded-[6px] bg-[#F7F3EC] border border-[#DFC9A6] flex items-start gap-2.5 text-[13px] text-[#3A3631]"
            >
              <CheckCircle2
                className="w-4 h-4 text-[#845F2B] shrink-0 mt-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <p className="leading-relaxed">{successMessage}</p>
            </div>
          )}

          {/* SIGN IN VIEW */}
          {mode === 'signin' && (
            <form onSubmit={handleSignInSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="auth-signin-email"
                  className="block text-[13px] font-medium text-[#2A2723]"
                >
                  Email Address
                </label>
                <input
                  id="auth-signin-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="mt-1.5 w-full px-3.5 py-2.5 text-[14px] text-[#161513] bg-white border border-[#D7CFC2] focus:border-[#845F2B] rounded-[5px] placeholder:text-[#9C9489] transition-colors"
                />
              </div>

              <div>
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="auth-signin-password"
                    className="block text-[13px] font-medium text-[#2A2723]"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => onChangeMode('forgot')}
                    className="text-[12.5px] font-medium text-[#845F2B] hover:text-[#61441A] transition-colors cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative mt-1.5">
                  <input
                    id="auth-signin-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-3.5 pr-10 py-2.5 text-[14px] text-[#161513] bg-white border border-[#D7CFC2] focus:border-[#845F2B] rounded-[5px] placeholder:text-[#9C9489] transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#7A7368] hover:text-[#161513] cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <Eye className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting || !isConfigured}
                className="w-full py-2.5 px-4 text-[14px] font-medium text-white bg-[#845F2B] hover:bg-[#6E4E21] disabled:opacity-55 disabled:cursor-not-allowed rounded-[6px] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                {submitting && (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                )}
                <span>{submitting ? 'Signing In...' : 'Sign In'}</span>
              </button>
            </form>
          )}

          {/* CREATE ACCOUNT VIEW */}
          {mode === 'signup' && (
            <form onSubmit={handleSignUpSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="auth-signup-name"
                    className="block text-[13px] font-medium text-[#2A2723]"
                  >
                    Full Name *
                  </label>
                  <input
                    id="auth-signup-name"
                    type="text"
                    autoComplete="name"
                    required
                    maxLength={120}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 w-full px-3.5 py-2.5 text-[14px] text-[#161513] bg-white border border-[#D7CFC2] focus:border-[#845F2B] rounded-[5px] placeholder:text-[#9C9489] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="auth-signup-company"
                    className="block text-[13px] font-medium text-[#2A2723]"
                  >
                    Company
                  </label>
                  <input
                    id="auth-signup-company"
                    type="text"
                    autoComplete="organization"
                    maxLength={140}
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Optional"
                    className="mt-1.5 w-full px-3.5 py-2.5 text-[14px] text-[#161513] bg-white border border-[#D7CFC2] focus:border-[#845F2B] rounded-[5px] placeholder:text-[#9C9489] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="auth-signup-email"
                  className="block text-[13px] font-medium text-[#2A2723]"
                >
                  Business Email *
                </label>
                <input
                  id="auth-signup-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="mt-1.5 w-full px-3.5 py-2.5 text-[14px] text-[#161513] bg-white border border-[#D7CFC2] focus:border-[#845F2B] rounded-[5px] placeholder:text-[#9C9489] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="auth-signup-password"
                  className="block text-[13px] font-medium text-[#2A2723]"
                >
                  Password *
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="auth-signup-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    required
                    minLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                    className="w-full pl-3.5 pr-10 py-2.5 text-[14px] text-[#161513] bg-white border border-[#D7CFC2] focus:border-[#845F2B] rounded-[5px] placeholder:text-[#9C9489] transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#7A7368] hover:text-[#161513] cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <Eye className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="auth-signup-confirm"
                  className="block text-[13px] font-medium text-[#2A2723]"
                >
                  Confirm Password *
                </label>
                <input
                  id="auth-signup-confirm"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  minLength={8}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter your password"
                  className="mt-1.5 w-full px-3.5 py-2.5 text-[14px] text-[#161513] bg-white border border-[#D7CFC2] focus:border-[#845F2B] rounded-[5px] placeholder:text-[#9C9489] transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={submitting || !isConfigured}
                className="w-full py-2.5 px-4 text-[14px] font-medium text-white bg-[#845F2B] hover:bg-[#6E4E21] disabled:opacity-55 disabled:cursor-not-allowed rounded-[6px] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                {submitting && (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                )}
                <span>{submitting ? 'Creating Account...' : 'Create Account'}</span>
              </button>
            </form>
          )}

          {/* FORGOT PASSWORD VIEW */}
          {mode === 'forgot' && (
            <form onSubmit={handleForgotSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="auth-forgot-email"
                  className="block text-[13px] font-medium text-[#2A2723]"
                >
                  Email Address
                </label>
                <input
                  id="auth-forgot-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="mt-1.5 w-full px-3.5 py-2.5 text-[14px] text-[#161513] bg-white border border-[#D7CFC2] focus:border-[#845F2B] rounded-[5px] placeholder:text-[#9C9489] transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={submitting || !isConfigured}
                className="w-full py-2.5 px-4 text-[14px] font-medium text-white bg-[#845F2B] hover:bg-[#6E4E21] disabled:opacity-55 disabled:cursor-not-allowed rounded-[6px] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                {submitting && (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                )}
                <span>{submitting ? 'Sending Link...' : 'Send Reset Link'}</span>
              </button>

              <button
                type="button"
                onClick={() => onChangeMode('signin')}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#5E584F] hover:text-[#845F2B] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>Back to Sign In</span>
              </button>
            </form>
          )}

          {/* PASSWORD RECOVERY VIEW */}
          {mode === 'recovery' && (
            <form onSubmit={handleRecoverySubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="auth-recovery-password"
                  className="block text-[13px] font-medium text-[#2A2723]"
                >
                  New Password
                </label>
                <input
                  id="auth-recovery-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 8 characters"
                  className="mt-1.5 w-full px-3.5 py-2.5 text-[14px] text-[#161513] bg-white border border-[#D7CFC2] focus:border-[#845F2B] rounded-[5px] placeholder:text-[#9C9489] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="auth-recovery-confirm"
                  className="block text-[13px] font-medium text-[#2A2723]"
                >
                  Confirm New Password
                </label>
                <input
                  id="auth-recovery-confirm"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  minLength={8}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter new password"
                  className="mt-1.5 w-full px-3.5 py-2.5 text-[14px] text-[#161513] bg-white border border-[#D7CFC2] focus:border-[#845F2B] rounded-[5px] placeholder:text-[#9C9489] transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2.5 px-4 text-[14px] font-medium text-white bg-[#845F2B] hover:bg-[#6E4E21] disabled:opacity-55 disabled:cursor-not-allowed rounded-[6px] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                {submitting && (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                )}
                <span>{submitting ? 'Updating Password...' : 'Update Password'}</span>
              </button>
            </form>
          )}

          {/* SIGNED-IN ACCOUNT SETTINGS VIEW */}
          {mode === 'account' && user && (
            <div className="space-y-5">
              <div className="p-3.5 rounded-[6px] bg-[#FAF8F4] border border-[#E7E0D5]">
                <p className="text-[11.5px] font-medium text-[#7A7368]">
                  Signed-in Email
                </p>
                <p className="mt-0.5 text-[14px] font-medium text-[#161513] break-all">
                  {user.email}
                </p>
              </div>

              <form onSubmit={handleProfileSubmit} className="space-y-3.5">
                <div>
                  <label
                    htmlFor="account-fullname"
                    className="block text-[13px] font-medium text-[#2A2723]"
                  >
                    Full Name
                  </label>
                  <input
                    id="account-fullname"
                    type="text"
                    required
                    maxLength={120}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="mt-1.5 w-full px-3.5 py-2.5 text-[14px] text-[#161513] bg-white border border-[#D7CFC2] focus:border-[#845F2B] rounded-[5px] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="account-company"
                    className="block text-[13px] font-medium text-[#2A2723]"
                  >
                    Company Name
                  </label>
                  <input
                    id="account-company"
                    type="text"
                    maxLength={140}
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Company or manufacturing unit"
                    className="mt-1.5 w-full px-3.5 py-2.5 text-[14px] text-[#161513] bg-white border border-[#D7CFC2] focus:border-[#845F2B] rounded-[5px] placeholder:text-[#9C9489] transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-2.5 px-4 text-[14px] font-medium text-white bg-[#845F2B] hover:bg-[#6E4E21] disabled:opacity-55 rounded-[6px] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  {submitting && (
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  )}
                  <span>Save Account Details</span>
                </button>
              </form>

              <div className="pt-4 border-t border-[#EFE9DF] space-y-3">
                {!showPasswordEditor ? (
                  <button
                    type="button"
                    onClick={() => {
                      setShowPasswordEditor(true);
                      setErrorMessage(null);
                      setSuccessMessage(null);
                    }}
                    className="inline-flex items-center gap-2 text-[13px] font-medium text-[#5E584F] hover:text-[#845F2B] transition-colors cursor-pointer"
                  >
                    <KeyRound className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                    <span>Change Password</span>
                  </button>
                ) : (
                  <form onSubmit={handleInlinePasswordChange} className="space-y-3">
                    <div>
                      <label
                        htmlFor="account-new-password"
                        className="block text-[13px] font-medium text-[#2A2723]"
                      >
                        New Password
                      </label>
                      <input
                        id="account-new-password"
                        type="password"
                        autoComplete="new-password"
                        required
                        minLength={8}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Minimum 8 characters"
                        className="mt-1.5 w-full px-3.5 py-2 text-[14px] text-[#161513] bg-white border border-[#D7CFC2] focus:border-[#845F2B] rounded-[5px]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="account-confirm-password"
                        className="block text-[13px] font-medium text-[#2A2723]"
                      >
                        Confirm New Password
                      </label>
                      <input
                        id="account-confirm-password"
                        type="password"
                        autoComplete="new-password"
                        required
                        minLength={8}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Re-enter new password"
                        className="mt-1.5 w-full px-3.5 py-2 text-[14px] text-[#161513] bg-white border border-[#D7CFC2] focus:border-[#845F2B] rounded-[5px]"
                      />
                    </div>
                    <div className="flex items-center gap-2.5">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="px-4 py-2 text-[13px] font-medium text-white bg-[#845F2B] hover:bg-[#6E4E21] disabled:opacity-55 rounded-[5px] transition-colors cursor-pointer"
                      >
                        Update Password
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setShowPasswordEditor(false);
                          setPassword('');
                          setConfirmPassword('');
                        }}
                        className="px-3.5 py-2 text-[13px] font-medium text-[#5E584F] hover:text-[#161513] cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleSignOutClick}
                    disabled={submitting}
                    className="w-full py-2.5 px-4 text-[13.5px] font-medium text-[#3A3631] bg-white hover:bg-[#FAF6EF] border border-[#D7CFC2] hover:border-[#845F2B] rounded-[6px] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <LogOut className="w-4 h-4 text-[#845F2B]" strokeWidth={1.75} aria-hidden="true" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
