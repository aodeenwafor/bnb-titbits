import type { Category, Resource, ResourceType } from '@/lib/types';
import { slugify } from '@/lib/utils';
import { supabase } from '@/lib/supabase';
import { isSupabaseConfigured } from '@/lib/config';
import { RESOURCES } from '@/data/resources';
import { VIDEOS } from '@/data/videos';
import { CATEGORIES } from '@/data/categories';
import {
  addCategoryLocal,
  addResourceLocal,
  deleteCategoryLocal,
  deleteResourceLocal,
  updateCategoryLocal,
  updateResourceLocal,
} from './contentStore';

/**
 * Admin CRUD for categories and resources. In real mode these persist to
 * Supabase; in demo mode they persist to the local content overlay so admins
 * can add, edit, and remove content and see it reflected across the app —
 * demonstrating the "add content without touching core code" architecture.
 */

const SEED_IDS = new Set([...RESOURCES, ...VIDEOS].map((r) => r.id));

/** True if the resource is part of the bundled seed (vs. an overlay addition). */
export function isSeedResource(id: string): boolean {
  return SEED_IDS.has(id);
}

// ---- Categories -----------------------------------------------------------

export async function createCategory(input: {
  title: string;
  description: string;
  icon: string;
}): Promise<Category> {
  const category: Category = {
    id: `cat-${slugify(input.title)}-${Date.now()}`,
    slug: slugify(input.title),
    title: input.title,
    description: input.description,
    icon: input.icon || 'Folder',
    sort_order: 100,
  };
  if (isSupabaseConfigured && supabase) {
    const { data } = await supabase.from('categories').insert(category).select().single();
    return (data as Category) ?? category;
  }
  addCategoryLocal(category);
  return category;
}

export async function editCategory(id: string, patch: Partial<Category>): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    await supabase.from('categories').update(patch).eq('id', id);
    return;
  }
  updateCategoryLocal(id, patch);
}

export async function removeCategory(id: string): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    await supabase.from('categories').delete().eq('id', id);
    return;
  }
  deleteCategoryLocal(id);
}

// ---- Resources ------------------------------------------------------------

export async function createResource(input: {
  categoryId: string;
  categorySlug: string;
  title: string;
  description: string;
  type: ResourceType;
  content?: string;
  fileType?: string;
}): Promise<Resource> {
  const resource: Resource = {
    id: `res-custom-${slugify(input.title)}-${Date.now()}`,
    category_id: input.categoryId,
    category_slug: input.categorySlug,
    slug: slugify(input.title),
    title: input.title,
    description: input.description,
    type: input.type,
    content: input.content || `# ${input.title}\n\n${input.description}`,
    file_type: input.fileType,
    file_url: ['pdf', 'excel', 'word', 'checklist', 'form', 'canva'].includes(input.type)
      ? '#generated'
      : undefined,
    tags: [input.categorySlug],
    sort_order: 100,
    is_published: true,
    created_at: new Date().toISOString(),
  };
  if (isSupabaseConfigured && supabase) {
    const { data } = await supabase.from('resources').insert(resource).select().single();
    return (data as Resource) ?? resource;
  }
  addResourceLocal(resource);
  return resource;
}

export async function editResource(id: string, patch: Partial<Resource>): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    await supabase.from('resources').update(patch).eq('id', id);
    return;
  }
  updateResourceLocal(id, patch, !isSeedResource(id));
}

export async function removeResource(id: string): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    await supabase.from('resources').delete().eq('id', id);
    return;
  }
  deleteResourceLocal(id, !isSeedResource(id));
}

// ---- Bulk import ----------------------------------------------------------

/**
 * Push the entire bundled content library (categories + resources + videos)
 * into Supabase. Idempotent: upserts by natural keys so it can be re-run safely.
 * Only available when Supabase is configured — this is how a fresh production
 * database gets fully populated from the single seed source of truth.
 */
export async function syncBundledContent(): Promise<{ categories: number; resources: number }> {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Connect Supabase to import the bundled library.');
  }

  const categoryRows = CATEGORIES.map((c) => ({
    slug: c.slug,
    title: c.title,
    description: c.description,
    icon: c.icon,
    sort_order: c.sort_order,
  }));
  await supabase.from('categories').upsert(categoryRows, { onConflict: 'slug' });

  const { data: dbCats } = await supabase.from('categories').select('id, slug');
  const idBySlug = new Map((dbCats ?? []).map((c) => [c.slug as string, c.id as string]));

  const resourceRows = [...RESOURCES, ...VIDEOS].map((r) => ({
    category_id: idBySlug.get(r.category_slug) ?? null,
    category_slug: r.category_slug,
    slug: r.slug,
    title: r.title,
    description: r.description,
    type: r.type,
    content: r.content ?? null,
    file_url: r.file_url ?? null,
    file_type: r.file_type ?? null,
    duration: r.duration ?? null,
    tags: r.tags ?? [],
    sort_order: r.sort_order,
    is_published: r.is_published,
  }));
  await supabase.from('resources').upsert(resourceRows, { onConflict: 'category_slug,slug' });

  return { categories: categoryRows.length, resources: resourceRows.length };
}
