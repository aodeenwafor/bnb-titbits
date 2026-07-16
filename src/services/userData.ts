import { supabase } from '@/lib/supabase';
import { isSupabaseConfigured } from '@/lib/config';

/**
 * Per-user data: bookmarks, lesson progress, and download history.
 *
 * With Supabase configured these read/write the `bookmarks`, `progress`, and
 * `downloads` tables (protected by row-level security). Otherwise state is
 * persisted to localStorage, namespaced by user id, so the demo experience is
 * still stateful and survives reloads.
 */

const key = (userId: string, kind: string) => `bnbtitbits:${userId}:${kind}`;

function readSet(userId: string, kind: string): Set<string> {
  try {
    const raw = localStorage.getItem(key(userId, kind));
    return new Set<string>(raw ? JSON.parse(raw) : []);
  } catch {
    return new Set();
  }
}

function writeSet(userId: string, kind: string, set: Set<string>): void {
  localStorage.setItem(key(userId, kind), JSON.stringify([...set]));
}

// --------------------------------------------------------------------------
// Bookmarks
// --------------------------------------------------------------------------

export async function getBookmarks(userId: string): Promise<string[]> {
  if (isSupabaseConfigured && supabase) {
    const { data } = await supabase.from('bookmarks').select('resource_id').eq('user_id', userId);
    if (data) return data.map((d) => d.resource_id as string);
  }
  return [...readSet(userId, 'bookmarks')];
}

export async function toggleBookmark(userId: string, resourceId: string): Promise<boolean> {
  const set = readSet(userId, 'bookmarks');
  const willAdd = !set.has(resourceId);

  if (isSupabaseConfigured && supabase) {
    if (willAdd) {
      await supabase.from('bookmarks').insert({ user_id: userId, resource_id: resourceId });
    } else {
      await supabase.from('bookmarks').delete().match({ user_id: userId, resource_id: resourceId });
    }
  }

  if (willAdd) set.add(resourceId);
  else set.delete(resourceId);
  writeSet(userId, 'bookmarks', set);
  return willAdd;
}

// --------------------------------------------------------------------------
// Progress (completed resources)
// --------------------------------------------------------------------------

export async function getCompleted(userId: string): Promise<string[]> {
  if (isSupabaseConfigured && supabase) {
    const { data } = await supabase
      .from('progress')
      .select('resource_id')
      .eq('user_id', userId)
      .eq('completed', true);
    if (data) return data.map((d) => d.resource_id as string);
  }
  return [...readSet(userId, 'progress')];
}

export async function setCompleted(
  userId: string,
  resourceId: string,
  completed: boolean,
): Promise<void> {
  const set = readSet(userId, 'progress');
  if (isSupabaseConfigured && supabase) {
    await supabase
      .from('progress')
      .upsert(
        { user_id: userId, resource_id: resourceId, completed, updated_at: new Date().toISOString() },
        { onConflict: 'user_id,resource_id' },
      );
  }
  if (completed) set.add(resourceId);
  else set.delete(resourceId);
  writeSet(userId, 'progress', set);
}

// --------------------------------------------------------------------------
// Downloads
// --------------------------------------------------------------------------

export async function getDownloads(userId: string): Promise<string[]> {
  if (isSupabaseConfigured && supabase) {
    const { data } = await supabase
      .from('downloads')
      .select('resource_id')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    if (data) return data.map((d) => d.resource_id as string);
  }
  return [...readSet(userId, 'downloads')];
}

export async function recordDownload(userId: string, resourceId: string): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    await supabase.from('downloads').insert({ user_id: userId, resource_id: resourceId });
  }
  const set = readSet(userId, 'downloads');
  set.add(resourceId);
  writeSet(userId, 'downloads', set);
}
