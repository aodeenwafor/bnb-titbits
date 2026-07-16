/**
 * Domain types shared across the application. These mirror the Supabase schema
 * (see `supabase/migrations`) so the data layer can swap between the live
 * backend and bundled seed data without any component changes.
 */

export type ResourceType =
  | 'lesson'
  | 'pdf'
  | 'excel'
  | 'word'
  | 'checklist'
  | 'form'
  | 'canva'
  | 'video'
  | 'calculator'
  | 'link';

export interface Category {
  id: string;
  slug: string;
  title: string;
  description: string;
  /** lucide-react icon name, resolved at render time. */
  icon: string;
  sort_order: number;
}

export interface Resource {
  id: string;
  category_id: string;
  category_slug: string;
  slug: string;
  title: string;
  description: string;
  type: ResourceType;
  /** Long-form markdown/plain body for lessons and articles. */
  content?: string;
  /** Download / external URL for files, videos, tools. */
  file_url?: string;
  file_type?: string;
  preview_image?: string;
  /** Video/lesson length in minutes, when applicable. */
  duration?: number;
  tags?: string[];
  sort_order: number;
  is_published: boolean;
  created_at: string;
}

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  is_admin: boolean;
  has_lifetime_access: boolean;
  notification_prefs: NotificationPrefs;
  created_at: string;
}

export interface NotificationPrefs {
  product_updates: boolean;
  new_content: boolean;
  announcements: boolean;
}

export interface Bookmark {
  id: string;
  user_id: string;
  resource_id: string;
  created_at: string;
}

export interface ProgressEntry {
  id: string;
  user_id: string;
  resource_id: string;
  completed: boolean;
  updated_at: string;
}

export interface DownloadEvent {
  id: string;
  user_id: string;
  resource_id: string;
  created_at: string;
}

export interface Announcement {
  id: string;
  title: string;
  body: string;
  created_at: string;
}

export interface Payment {
  id: string;
  user_id: string;
  email: string;
  amount: number;
  currency: string;
  status: 'paid' | 'pending' | 'refunded' | 'failed';
  stripe_session_id?: string;
  created_at: string;
}

export interface SearchResult {
  resource: Resource;
  category?: Category;
}
