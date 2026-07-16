import type { Category } from '@/lib/types';

/**
 * The primary content categories. These map 1:1 to the sidebar's content
 * sections and to the `categories` table in Supabase. Adding a new category is
 * a pure data change — no component needs to be modified.
 */
export const CATEGORIES: Category[] = [
  {
    id: 'cat-getting-started',
    slug: 'getting-started',
    title: 'Getting Started',
    description: 'Decide, plan, and launch your first short-term rental the right way.',
    icon: 'Rocket',
    sort_order: 1,
  },
  {
    id: 'cat-property-setup',
    slug: 'property-setup',
    title: 'Property Setup',
    description: 'Room-by-room checklists and inventories to outfit a guest-ready space.',
    icon: 'Home',
    sort_order: 2,
  },
  {
    id: 'cat-guest-management',
    slug: 'guest-management',
    title: 'Guest Management',
    description: 'Screen, message, and delight guests from booking to checkout.',
    icon: 'Users',
    sort_order: 3,
  },
  {
    id: 'cat-operations',
    slug: 'operations',
    title: 'Operations',
    description: 'Run turnovers, maintenance, and vendors like a professional.',
    icon: 'Settings',
    sort_order: 4,
  },
  {
    id: 'cat-safety',
    slug: 'safety',
    title: 'Safety',
    description: 'Protect your property, your guests, and your income.',
    icon: 'ShieldCheck',
    sort_order: 5,
  },
  {
    id: 'cat-finance',
    slug: 'finance',
    title: 'Finance',
    description: 'Calculators and trackers to keep your rental profitable.',
    icon: 'Calculator',
    sort_order: 6,
  },
];

export const categoryBySlug = (slug: string): Category | undefined =>
  CATEGORIES.find((c) => c.slug === slug);

export const categoryById = (id: string): Category | undefined =>
  CATEGORIES.find((c) => c.id === id);
