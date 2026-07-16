import type { NotificationPrefs, Profile } from '@/lib/types';
import { supabase } from '@/lib/supabase';
import { isSupabaseConfigured } from '@/lib/config';

/**
 * Authentication + profile service.
 *
 * Real mode: delegates to Supabase Auth and a `profiles` table.
 * Demo mode: a self-contained mock that persists a session and profile to
 * localStorage, so sign-up, login, password reset, profile edits, and access
 * gating can all be demonstrated without a backend.
 */

const AUTH_KEY = 'bnbtitbits:auth';
const PROFILES_KEY = 'bnbtitbits:profiles';

const DEFAULT_PREFS: NotificationPrefs = {
  product_updates: true,
  new_content: true,
  announcements: true,
};

// ---- demo persistence helpers --------------------------------------------

function loadProfiles(): Record<string, Profile> {
  try {
    return JSON.parse(localStorage.getItem(PROFILES_KEY) ?? '{}');
  } catch {
    return {};
  }
}

function saveProfiles(map: Record<string, Profile>) {
  localStorage.setItem(PROFILES_KEY, JSON.stringify(map));
}

function setCurrent(userId: string | null) {
  if (userId) localStorage.setItem(AUTH_KEY, userId);
  else localStorage.removeItem(AUTH_KEY);
}

function demoProfileFrom(email: string, fullName: string, grantAccess: boolean): Profile {
  const profiles = loadProfiles();
  const existing = Object.values(profiles).find((p) => p.email === email);
  if (existing) {
    if (grantAccess) existing.has_lifetime_access = true;
    profiles[existing.id] = existing;
    saveProfiles(profiles);
    return existing;
  }
  const id = `demo-${crypto.randomUUID()}`;
  const profile: Profile = {
    id,
    email,
    full_name: fullName || email.split('@')[0],
    // The seeded admin account is an administrator.
    is_admin: email.toLowerCase() === 'admin@bnbtitbits.com',
    has_lifetime_access: grantAccess || email.toLowerCase() === 'admin@bnbtitbits.com',
    notification_prefs: DEFAULT_PREFS,
    created_at: new Date().toISOString(),
  };
  profiles[id] = profile;
  saveProfiles(profiles);
  return profile;
}

// ---- profile fetch (real mode) -------------------------------------------

async function fetchProfile(userId: string, email: string): Promise<Profile> {
  if (!supabase) throw new Error('Supabase not configured');
  const { data } = await supabase.from('profiles').select('*').eq('id', userId).single();
  if (data) return data as Profile;
  // First login — create a profile row.
  const profile: Profile = {
    id: userId,
    email,
    full_name: email.split('@')[0],
    is_admin: false,
    has_lifetime_access: false,
    notification_prefs: DEFAULT_PREFS,
    created_at: new Date().toISOString(),
  };
  await supabase.from('profiles').insert(profile);
  return profile;
}

// ---- public API ----------------------------------------------------------

export async function getCurrentProfile(): Promise<Profile | null> {
  if (isSupabaseConfigured && supabase) {
    const { data } = await supabase.auth.getUser();
    if (!data.user) return null;
    return fetchProfile(data.user.id, data.user.email ?? '');
  }
  const id = localStorage.getItem(AUTH_KEY);
  if (!id) return null;
  return loadProfiles()[id] ?? null;
}

export async function signUp(email: string, password: string, fullName: string): Promise<Profile> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } },
    });
    if (error) throw error;
    if (!data.user) throw new Error('Check your email to confirm your account.');
    return fetchProfile(data.user.id, email);
  }
  const profile = demoProfileFrom(email, fullName, false);
  setCurrent(profile.id);
  return profile;
}

export async function signIn(email: string, password: string): Promise<Profile> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return fetchProfile(data.user.id, email);
  }
  // Demo: accept any credentials and grant access so every screen is explorable.
  const profile = demoProfileFrom(email, email.split('@')[0], true);
  setCurrent(profile.id);
  return profile;
}

export async function signOut(): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    await supabase.auth.signOut();
    return;
  }
  setCurrent(null);
}

export async function resetPassword(email: string): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    if (error) throw error;
    return;
  }
  // Demo: no-op success.
  return;
}

export async function updatePassword(newPassword: string): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) throw error;
  }
  // Demo: nothing to persist.
}

export async function updateProfile(patch: Partial<Profile>): Promise<Profile> {
  const current = await getCurrentProfile();
  if (!current) throw new Error('Not signed in');
  const next = { ...current, ...patch };

  if (isSupabaseConfigured && supabase) {
    await supabase.from('profiles').update(patch).eq('id', current.id);
    if (patch.email && patch.email !== current.email) {
      await supabase.auth.updateUser({ email: patch.email });
    }
    return next;
  }

  const profiles = loadProfiles();
  profiles[current.id] = next;
  saveProfiles(profiles);
  return next;
}

/** Grant lifetime access — called after a successful (real or simulated) payment. */
export async function grantLifetimeAccess(
  email: string,
  fullName?: string,
): Promise<Profile> {
  if (isSupabaseConfigured && supabase) {
    const current = await getCurrentProfile();
    if (current) {
      await supabase.from('profiles').update({ has_lifetime_access: true }).eq('id', current.id);
      return { ...current, has_lifetime_access: true };
    }
    throw new Error('Sign in to complete access provisioning.');
  }
  const profile = demoProfileFrom(email, fullName ?? email.split('@')[0], true);
  setCurrent(profile.id);
  return profile;
}

/** Subscribe to auth changes (real mode only); returns an unsubscribe fn. */
export function onAuthChange(callback: () => void): () => void {
  if (isSupabaseConfigured && supabase) {
    const { data } = supabase.auth.onAuthStateChange(() => callback());
    return () => data.subscription.unsubscribe();
  }
  return () => {};
}
