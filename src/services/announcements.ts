import type { Announcement } from '@/lib/types';
import { ANNOUNCEMENTS } from '@/data/announcements';
import { supabase } from '@/lib/supabase';
import { isSupabaseConfigured } from '@/lib/config';

/**
 * Announcements service. Reads/writes Supabase when configured; otherwise uses
 * a localStorage-backed copy seeded from bundled data so admins can create and
 * remove announcements in demo mode.
 */

const KEY = 'bnbtitbits:announcements';

function loadLocal(): Announcement[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* ignore */
  }
  localStorage.setItem(KEY, JSON.stringify(ANNOUNCEMENTS));
  return [...ANNOUNCEMENTS];
}

function saveLocal(list: Announcement[]) {
  localStorage.setItem(KEY, JSON.stringify(list));
}

export async function getAnnouncements(): Promise<Announcement[]> {
  if (isSupabaseConfigured && supabase) {
    const { data } = await supabase
      .from('announcements')
      .select('*')
      .order('created_at', { ascending: false });
    if (data) return data as Announcement[];
  }
  return loadLocal().sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at));
}

export async function createAnnouncement(title: string, body: string): Promise<Announcement> {
  const announcement: Announcement = {
    id: `ann-${crypto.randomUUID()}`,
    title,
    body,
    created_at: new Date().toISOString(),
  };
  if (isSupabaseConfigured && supabase) {
    const { data } = await supabase
      .from('announcements')
      .insert({ title, body })
      .select()
      .single();
    if (data) return data as Announcement;
  }
  const list = loadLocal();
  list.unshift(announcement);
  saveLocal(list);
  return announcement;
}

export async function deleteAnnouncement(id: string): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    await supabase.from('announcements').delete().eq('id', id);
    return;
  }
  saveLocal(loadLocal().filter((a) => a.id !== id));
}
