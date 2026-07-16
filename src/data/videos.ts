import type { Resource } from '@/lib/types';
import { slugify } from '@/lib/utils';

/**
 * Tutorial videos organised by category. Videos are Resource records with
 * `type: 'video'` so the same cards, bookmarks, progress, and search work
 * across them. `file_url` points at the video source (placeholder in demo).
 */
type VideoDef = [title: string, categorySlug: string, categoryId: string, minutes: number];

const VIDEO_DEFS: VideoDef[] = [
  ['Your First 30 Days as a Host', 'getting-started', 'cat-getting-started', 12],
  ['Taking Listing Photos on a Phone', 'getting-started', 'cat-getting-started', 9],
  ['Writing a Listing That Books', 'getting-started', 'cat-getting-started', 8],
  ['Staging a Bedroom Like a Pro', 'property-setup', 'cat-property-setup', 10],
  ['Setting Up Guest Wi-Fi & Streaming', 'property-setup', 'cat-property-setup', 7],
  ['Installing a Smart Lock', 'property-setup', 'cat-property-setup', 11],
  ['The Perfect Guest Message Flow', 'guest-management', 'cat-guest-management', 9],
  ['Handling a Difficult Guest', 'guest-management', 'cat-guest-management', 8],
  ['Earning Five-Star Reviews', 'guest-management', 'cat-guest-management', 6],
  ['A Faster Turnover Routine', 'operations', 'cat-operations', 14],
  ['Building Your Vendor Bench', 'operations', 'cat-operations', 7],
  ['Preventing Unauthorized Parties', 'safety', 'cat-safety', 8],
  ['Choosing Safe, Legal Cameras', 'safety', 'cat-safety', 6],
  ['Reading a Profit & Loss Statement', 'finance', 'cat-finance', 10],
  ['Pricing for Your Season', 'finance', 'cat-finance', 9],
];

export const VIDEOS: Resource[] = VIDEO_DEFS.map(([title, categorySlug, categoryId, minutes], i) => ({
  id: `vid-${slugify(title)}`,
  category_id: categoryId,
  category_slug: categorySlug,
  slug: slugify(title),
  title,
  description: `A step-by-step video walkthrough: ${title.toLowerCase()}.`,
  type: 'video' as const,
  file_url: 'https://www.w3.org/2010/05/sintel/trailer_hd.mp4',
  file_type: 'MP4',
  duration: minutes,
  tags: [categorySlug, 'video'],
  sort_order: i + 1,
  is_published: true,
  created_at: new Date(Date.parse('2026-02-01T00:00:00Z') + i * 36e5).toISOString(),
}));
