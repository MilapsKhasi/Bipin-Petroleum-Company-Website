import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

export interface AuthActionResult {
  error: string | null;
  requiresEmailConfirmation?: boolean;
}

export interface SignUpPayload {
  email: string;
  password: string;
  fullName: string;
  companyName?: string;
}

export interface UpdateProfilePayload {
  fullName: string;
  companyName?: string;
}

interface AuthContextValue {
  user: User | null;
  session: Session | null;
  loading: boolean;
  isConfigured: boolean;
  isRecoveryMode: boolean;
  clearRecoveryMode: () => void;
  signIn: (email: string, password: string) => Promise<AuthActionResult>;
  signUp: (payload: SignUpPayload) => Promise<AuthActionResult>;
  signOut: () => Promise<AuthActionResult>;
  resetPassword: (email: string) => Promise<AuthActionResult>;
  updatePassword: (newPassword: string) => Promise<AuthActionResult>;
  updateProfile: (payload: UpdateProfilePayload) => Promise<AuthActionResult>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

function formatAuthError(message: string | undefined): string {
  if (!message) {
    return 'Unable to complete the request. Please try again.';
  }
  const normalized = message.toLowerCase();
  if (normalized.includes('invalid login credentials')) {
    return 'Incorrect email address or password. Please check your credentials and try again.';
  }
  if (normalized.includes('email not confirmed')) {
    return 'Please verify your email address using the confirmation link sent to your inbox before signing in.';
  }
  if (normalized.includes('user already registered')) {
    return 'An account with this email address already exists. Please sign in instead.';
  }
  if (normalized.includes('rate limit') || normalized.includes('too many requests')) {
    return 'Too many attempts. Please wait a moment before trying again.';
  }
  return message;
}

function getSafeRedirectUrl(): string {
  return window.location.origin;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured);
  const [isRecoveryMode, setIsRecoveryMode] = useState<boolean>(false);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    let isMounted = true;

    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (!isMounted) return;
        setSession(data.session ?? null);
        setUser(data.session?.user ?? null);
        setLoading(false);
      })
      .catch(() => {
        if (!isMounted) return;
        setSession(null);
        setUser(null);
        setLoading(false);
      });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, nextSession) => {
      if (!isMounted) return;
      setSession(nextSession ?? null);
      setUser(nextSession?.user ?? null);
      setLoading(false);

      if (event === 'PASSWORD_RECOVERY') {
        setIsRecoveryMode(true);
      } else if (event === 'SIGNED_OUT') {
        setIsRecoveryMode(false);
      }
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const clearRecoveryMode = useCallback(() => {
    setIsRecoveryMode(false);
  }, []);

  const signIn = useCallback(
    async (email: string, password: string): Promise<AuthActionResult> => {
      if (!supabase) {
        return { error: 'Authentication service is not configured yet.' };
      }

      const trimmedEmail = email.trim().toLowerCase();
      if (!EMAIL_PATTERN.test(trimmedEmail)) {
        return { error: 'Please enter a valid email address.' };
      }
      if (!password) {
        return { error: 'Please enter your password.' };
      }

      const { error } = await supabase.auth.signInWithPassword({
        email: trimmedEmail,
        password,
      });

      if (error) {
        return { error: formatAuthError(error.message) };
      }
      return { error: null };
    },
    [],
  );

  const signUp = useCallback(
    async ({
      email,
      password,
      fullName,
      companyName,
    }: SignUpPayload): Promise<AuthActionResult> => {
      if (!supabase) {
        return { error: 'Authentication service is not configured yet.' };
      }

      const trimmedEmail = email.trim().toLowerCase();
      const trimmedName = fullName.trim().slice(0, 120);
      const trimmedCompany = (companyName ?? '').trim().slice(0, 140);

      if (!trimmedName) {
        return { error: 'Please enter your full name.' };
      }
      if (!EMAIL_PATTERN.test(trimmedEmail)) {
        return { error: 'Please enter a valid business email address.' };
      }
      if (password.length < MIN_PASSWORD_LENGTH) {
        return {
          error: `Password must be at least ${MIN_PASSWORD_LENGTH} characters long.`,
        };
      }

      const { data, error } = await supabase.auth.signUp({
        email: trimmedEmail,
        password,
        options: {
          emailRedirectTo: getSafeRedirectUrl(),
          data: {
            full_name: trimmedName,
            company_name: trimmedCompany,
          },
        },
      });

      if (error) {
        return { error: formatAuthError(error.message) };
      }

      const requiresEmailConfirmation = !data.session;
      return { error: null, requiresEmailConfirmation };
    },
    [],
  );

  const signOut = useCallback(async (): Promise<AuthActionResult> => {
    if (!supabase) {
      return { error: null };
    }

    const { error } = await supabase.auth.signOut();
    if (error) {
      return { error: formatAuthError(error.message) };
    }
    setIsRecoveryMode(false);
    return { error: null };
  }, []);

  const resetPassword = useCallback(
    async (email: string): Promise<AuthActionResult> => {
      if (!supabase) {
        return { error: 'Authentication service is not configured yet.' };
      }

      const trimmedEmail = email.trim().toLowerCase();
      if (!EMAIL_PATTERN.test(trimmedEmail)) {
        return { error: 'Please enter a valid email address.' };
      }

      const { error } = await supabase.auth.resetPasswordForEmail(trimmedEmail, {
        redirectTo: getSafeRedirectUrl(),
      });

      if (error) {
        return { error: formatAuthError(error.message) };
      }
      return { error: null };
    },
    [],
  );

  const updatePassword = useCallback(
    async (newPassword: string): Promise<AuthActionResult> => {
      if (!supabase) {
        return { error: 'Authentication service is not configured yet.' };
      }

      if (newPassword.length < MIN_PASSWORD_LENGTH) {
        return {
          error: `New password must be at least ${MIN_PASSWORD_LENGTH} characters long.`,
        };
      }

      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) {
        return { error: formatAuthError(error.message) };
      }
      setIsRecoveryMode(false);
      return { error: null };
    },
    [],
  );

  const updateProfile = useCallback(
    async ({
      fullName,
      companyName,
    }: UpdateProfilePayload): Promise<AuthActionResult> => {
      if (!supabase) {
        return { error: 'Authentication service is not configured yet.' };
      }

      const trimmedName = fullName.trim().slice(0, 120);
      const trimmedCompany = (companyName ?? '').trim().slice(0, 140);

      if (!trimmedName) {
        return { error: 'Full name cannot be empty.' };
      }

      const { data, error } = await supabase.auth.updateUser({
        data: {
          full_name: trimmedName,
          company_name: trimmedCompany,
        },
      });

      if (error) {
        return { error: formatAuthError(error.message) };
      }
      if (data.user) {
        setUser(data.user);
      }
      return { error: null };
    },
    [],
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        loading,
        isConfigured: isSupabaseConfigured,
        isRecoveryMode,
        clearRecoveryMode,
        signIn,
        signUp,
        signOut,
        resetPassword,
        updatePassword,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
