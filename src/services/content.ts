import type { Category, Resource, SearchResult } from '@/lib/types';
import { CATEGORIES, categoryById } from '@/data/categories';
import { RESOURCES } from '@/data/resources';
import { VIDEOS } from '@/data/videos';
import { supabase } from '@/lib/supabase';
import { isSupabaseConfigured } from '@/lib/config';
import { mergeCategories, mergeResources } from './contentStore';

/**
 * Content access layer. Reads from Supabase when it is configured, otherwise
 * serves the bundled seed content (DEMO MODE). All content — lessons,
 * checklists, templates, calculators, and videos — is unified as `Resource`
 * records so a single set of components renders everything.
 */

const SEED: Resource[] = [...RESOURCES, ...VIDEOS];
/** Seed content with the demo admin overlay (additions/edits/deletions) applied. */
const ALL_SEED = (): Resource[] => mergeResources(SEED);

async function fetchAllFromSupabase(): Promise<Resource[]> {
  if (!supabase) return ALL_SEED();
  const { data, error } = await supabase
    .from('resources')
    .select('*')
    .eq('is_published', true)
    .order('sort_order', { ascending: true });
  if (error || !data) return ALL_SEED();
  return data as Resource[];
}

export async function getCategories(): Promise<Category[]> {
  if (isSupabaseConfigured && supabase) {
    const { data } = await supabase.from('categories').select('*').order('sort_order');
    if (data && data.length) return data as Category[];
  }
  return mergeCategories(CATEGORIES);
}

export async function getAllResources(): Promise<Resource[]> {
  if (isSupabaseConfigured) return fetchAllFromSupabase();
  return ALL_SEED();
}

export async function getResourcesByCategory(categorySlug: string): Promise<Resource[]> {
  const all = await getAllResources();
  return all
    .filter((r) => r.category_slug === categorySlug && r.type !== 'video')
    .sort((a, b) => a.sort_order - b.sort_order);
}

export async function getResourceById(id: string): Promise<Resource | undefined> {
  const all = await getAllResources();
  return all.find((r) => r.id === id);
}

export async function getResourceBySlug(
  categorySlug: string,
  slug: string,
): Promise<Resource | undefined> {
  const all = await getAllResources();
  return all.find((r) => r.category_slug === categorySlug && r.slug === slug);
}

export async function getVideos(): Promise<Resource[]> {
  const all = await getAllResources();
  return all.filter((r) => r.type === 'video');
}

export async function getDownloadables(): Promise<Resource[]> {
  const all = await getAllResources();
  const types = ['pdf', 'excel', 'word', 'checklist', 'form', 'canva'];
  return all.filter((r) => types.includes(r.type));
}

export async function getCalculators(): Promise<Resource[]> {
  const all = await getAllResources();
  return all.filter((r) => r.type === 'calculator');
}

export async function getRecentResources(limit = 6): Promise<Resource[]> {
  const all = await getAllResources();
  return [...all]
    .sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at))
    .slice(0, limit);
}

/**
 * "Popular" resources. With a live backend this would rank by download/view
 * counts; in demo mode we surface a curated, deterministic selection.
 */
export async function getPopularResources(limit = 6): Promise<Resource[]> {
  const all = await getAllResources();
  const featuredSlugs = [
    'turnover-checklist',
    'guest-messaging',
    'startup-cost-calculator',
    'cleaning-sop',
    'house-rules',
    'roi-calculator',
    'bedroom-checklist',
    'check-in-instructions',
  ];
  const featured = featuredSlugs
    .map((s) => all.find((r) => r.slug === s))
    .filter((r): r is Resource => Boolean(r));
  return featured.slice(0, limit);
}

export async function searchResources(query: string): Promise<SearchResult[]> {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const all = await getAllResources();
  return all
    .filter((r) => {
      const haystack = `${r.title} ${r.description} ${r.type} ${(r.tags ?? []).join(' ')}`.toLowerCase();
      return haystack.includes(q);
    })
    .slice(0, 30)
    .map((resource) => ({ resource, category: categoryById(resource.category_id) }));
}

export { CATEGORIES, categoryById };
