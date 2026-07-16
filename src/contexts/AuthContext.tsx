import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import type { Profile } from '@/lib/types';
import * as authService from '@/services/auth';
import { onAuthChange } from '@/services/auth';

interface AuthContextValue {
  profile: Profile | null;
  loading: boolean;
  isAuthenticated: boolean;
  hasAccess: boolean;
  isAdmin: boolean;
  signUp: (email: string, password: string, fullName: string) => Promise<Profile>;
  signIn: (email: string, password: string) => Promise<Profile>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  updatePassword: (password: string) => Promise<void>;
  updateProfile: (patch: Partial<Profile>) => Promise<void>;
  refresh: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    const p = await authService.getCurrentProfile();
    setProfile(p);
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      const p = await authService.getCurrentProfile();
      if (active) {
        setProfile(p);
        setLoading(false);
      }
    })();
    const unsub = onAuthChange(() => void refresh());
    return () => {
      active = false;
      unsub();
    };
  }, [refresh]);

  const signUp = useCallback(async (email: string, password: string, fullName: string) => {
    const p = await authService.signUp(email, password, fullName);
    setProfile(p);
    return p;
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    const p = await authService.signIn(email, password);
    setProfile(p);
    return p;
  }, []);

  const signOut = useCallback(async () => {
    await authService.signOut();
    setProfile(null);
  }, []);

  const updateProfile = useCallback(async (patch: Partial<Profile>) => {
    const next = await authService.updateProfile(patch);
    setProfile(next);
  }, []);

  const value: AuthContextValue = {
    profile,
    loading,
    isAuthenticated: Boolean(profile),
    hasAccess: Boolean(profile?.has_lifetime_access),
    isAdmin: Boolean(profile?.is_admin),
    signUp,
    signIn,
    signOut,
    resetPassword: authService.resetPassword,
    updatePassword: authService.updatePassword,
    updateProfile,
    refresh,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
