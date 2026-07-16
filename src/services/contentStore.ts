import type { Category, Resource } from '@/lib/types';

/**
 * Local content overlay for DEMO MODE admin editing. Seed content ships in the
 * bundle (read-only source of truth); admin additions, edits, and deletions are
 * layered on top via localStorage so the admin console is fully functional
 * without a backend. With Supabase configured, admin writes go to the database
 * instead (see contentAdmin service).
 */

interface Overlay {
  categories: Category[];
  resources: Resource[];
  overrides: Record<string, Partial<Resource>>;
  hiddenResources: string[];
  hiddenCategories: string[];
}

const KEY = 'bnbtitbits:content-overlay';

const empty: Overlay = {
  categories: [],
  resources: [],
  overrides: {},
  hiddenResources: [],
  hiddenCategories: [],
};

export function loadOverlay(): Overlay {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...empty, ...JSON.parse(raw) };
  } catch {
    /* ignore */
  }
  return { ...empty };
}

function save(overlay: Overlay) {
  localStorage.setItem(KEY, JSON.stringify(overlay));
}

/** Apply the overlay to seed categories. */
export function mergeCategories(seed: Category[]): Category[] {
  const o = loadOverlay();
  const base = seed.filter((c) => !o.hiddenCategories.includes(c.id));
  return [...base, ...o.categories].sort((a, b) => a.sort_order - b.sort_order);
}

/** Apply the overlay to seed resources. */
export function mergeResources(seed: Resource[]): Resource[] {
  const o = loadOverlay();
  const merged = seed
    .filter((r) => !o.hiddenResources.includes(r.id))
    .map((r) => (o.overrides[r.id] ? { ...r, ...o.overrides[r.id] } : r));
  return [...merged, ...o.resources];
}

// ---- mutations (demo) -----------------------------------------------------

export function addCategoryLocal(category: Category) {
  const o = loadOverlay();
  o.categories.push(category);
  save(o);
}

export function updateCategoryLocal(id: string, patch: Partial<Category>) {
  const o = loadOverlay();
  const idx = o.categories.findIndex((c) => c.id === id);
  if (idx >= 0) o.categories[idx] = { ...o.categories[idx], ...patch };
  save(o);
}

export function deleteCategoryLocal(id: string) {
  const o = loadOverlay();
  o.categories = o.categories.filter((c) => c.id !== id);
  if (!o.hiddenCategories.includes(id)) o.hiddenCategories.push(id);
  save(o);
}

export function addResourceLocal(resource: Resource) {
  const o = loadOverlay();
  o.resources.push(resource);
  save(o);
}

export function updateResourceLocal(id: string, patch: Partial<Resource>, isOverlay: boolean) {
  const o = loadOverlay();
  if (isOverlay) {
    const idx = o.resources.findIndex((r) => r.id === id);
    if (idx >= 0) o.resources[idx] = { ...o.resources[idx], ...patch };
  } else {
    o.overrides[id] = { ...o.overrides[id], ...patch };
  }
  save(o);
}

export function deleteResourceLocal(id: string, isOverlay: boolean) {
  const o = loadOverlay();
  if (isOverlay) {
    o.resources = o.resources.filter((r) => r.id !== id);
  } else if (!o.hiddenResources.includes(id)) {
    o.hiddenResources.push(id);
  }
  save(o);
}
