import type { Payment, Profile, Resource } from '@/lib/types';
import { supabase } from '@/lib/supabase';
import { isSupabaseConfigured } from '@/lib/config';
import { BRAND } from '@/lib/config';
import { getAllResources, getPopularResources } from './content';

/**
 * Admin data service — users, payments, and platform statistics.
 * Real mode reads aggregate views/tables in Supabase (guarded by admin RLS).
 * Demo mode derives figures from local profiles plus deterministic sample data
 * so the console is populated and interactive.
 */

const PROFILES_KEY = 'bnbtitbits:profiles';

function localProfiles(): Profile[] {
  try {
    return Object.values(JSON.parse(localStorage.getItem(PROFILES_KEY) ?? '{}')) as Profile[];
  } catch {
    return [];
  }
}

/** A few seeded sample members so the console isn't empty on first run. */
const SAMPLE_MEMBERS: Profile[] = [
  member('Maya Reynolds', 'maya@example.com', '2026-03-02'),
  member('Daniel Kim', 'daniel@example.com', '2026-04-11'),
  member('Priya Sharma', 'priya@example.com', '2026-05-19'),
  member('Tom Alvarez', 'tom@example.com', '2026-06-01'),
];

function member(full_name: string, email: string, created: string): Profile {
  return {
    id: `sample-${email}`,
    email,
    full_name,
    is_admin: false,
    has_lifetime_access: true,
    notification_prefs: { product_updates: true, new_content: true, announcements: true },
    created_at: `${created}T09:00:00Z`,
  };
}

export async function getUsers(): Promise<Profile[]> {
  if (isSupabaseConfigured && supabase) {
    const { data } = await supabase.from('profiles').select('*').order('created_at', { ascending: false });
    if (data) return data as Profile[];
  }
  const locals = localProfiles();
  const merged = [...locals];
  // Add samples that aren't shadowed by a real local account.
  for (const s of SAMPLE_MEMBERS) {
    if (!merged.some((m) => m.email === s.email)) merged.push(s);
  }
  return merged.sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at));
}

export async function getPayments(): Promise<Payment[]> {
  if (isSupabaseConfigured && supabase) {
    const { data } = await supabase.from('payments').select('*').order('created_at', { ascending: false });
    if (data) return data as Payment[];
  }
  const users = await getUsers();
  return users
    .filter((u) => u.has_lifetime_access)
    .map((u) => ({
      id: `pay-${u.id}`,
      user_id: u.id,
      email: u.email,
      amount: BRAND.price,
      currency: BRAND.currency,
      status: 'paid' as const,
      created_at: u.created_at,
    }));
}

export interface DownloadStat {
  resource: Resource;
  count: number;
}

export interface AdminStats {
  totalUsers: number;
  members: number;
  revenue: number;
  totalResources: number;
  totalDownloads: number;
  popular: DownloadStat[];
}

export async function getStats(): Promise<AdminStats> {
  const [users, payments, resources, popular] = await Promise.all([
    getUsers(),
    getPayments(),
    getAllResources(),
    getPopularResources(6),
  ]);

  // Deterministic pseudo-download counts for demo popularity ranking.
  const popularStats: DownloadStat[] = popular.map((r, i) => ({
    resource: r,
    count: 480 - i * 55 + (r.title.length % 7) * 5,
  }));
  const totalDownloads = popularStats.reduce((s, p) => s + p.count, 0) + resources.length * 3;

  return {
    totalUsers: users.length,
    members: users.filter((u) => u.has_lifetime_access).length,
    revenue: payments.filter((p) => p.status === 'paid').reduce((s, p) => s + p.amount, 0),
    totalResources: resources.length,
    totalDownloads,
    popular: popularStats,
  };
}
