-- ===========================================================================
-- BNB Titbits — initial schema
-- Run with: supabase db push   (or paste into the Supabase SQL editor)
-- ===========================================================================

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- profiles  (1:1 with auth.users)
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text not null default '',
  is_admin boolean not null default false,
  has_lifetime_access boolean not null default false,
  notification_prefs jsonb not null default
    '{"product_updates":true,"new_content":true,"announcements":true}'::jsonb,
  created_at timestamptz not null default now()
);

-- Helper: is the current user an admin? SECURITY DEFINER avoids RLS recursion.
create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select coalesce((select is_admin from public.profiles where id = auth.uid()), false);
$$;

-- Auto-create a profile whenever a new auth user signs up.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data ->> 'full_name', ''))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- content: categories + resources
-- ---------------------------------------------------------------------------
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null default '',
  icon text not null default 'Folder',
  sort_order int not null default 100
);

create table if not exists public.resources (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.categories (id) on delete cascade,
  category_slug text not null,
  slug text not null,
  title text not null,
  description text not null default '',
  type text not null default 'lesson',
  content text,
  file_url text,
  file_type text,
  preview_image text,
  duration int,
  tags text[] not null default '{}',
  sort_order int not null default 100,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  unique (category_slug, slug)
);

-- ---------------------------------------------------------------------------
-- per-user data
-- (resource_id is text so it works with both DB rows and bundled content)
-- ---------------------------------------------------------------------------
create table if not exists public.bookmarks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  resource_id text not null,
  created_at timestamptz not null default now(),
  unique (user_id, resource_id)
);

create table if not exists public.progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  resource_id text not null,
  completed boolean not null default true,
  updated_at timestamptz not null default now(),
  unique (user_id, resource_id)
);

create table if not exists public.downloads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  resource_id text not null,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- announcements + payments
-- ---------------------------------------------------------------------------
create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id) on delete set null,
  email text not null,
  amount numeric not null,
  currency text not null default 'USD',
  status text not null default 'paid',
  stripe_session_id text unique,
  created_at timestamptz not null default now()
);

-- ===========================================================================
-- Row Level Security
-- ===========================================================================
alter table public.profiles      enable row level security;
alter table public.categories    enable row level security;
alter table public.resources     enable row level security;
alter table public.bookmarks     enable row level security;
alter table public.progress      enable row level security;
alter table public.downloads     enable row level security;
alter table public.announcements enable row level security;
alter table public.payments      enable row level security;

-- profiles
create policy "own profile read"    on public.profiles for select using (auth.uid() = id or public.is_admin());
create policy "own profile update"  on public.profiles for update using (auth.uid() = id);
create policy "admin profile update" on public.profiles for update using (public.is_admin());

-- content: readable by any authenticated user; writable by admins only
create policy "content read categories" on public.categories for select using (auth.role() = 'authenticated');
create policy "admin write categories"  on public.categories for all using (public.is_admin()) with check (public.is_admin());
create policy "content read resources"  on public.resources  for select using (auth.role() = 'authenticated');
create policy "admin write resources"   on public.resources  for all using (public.is_admin()) with check (public.is_admin());

-- per-user data: users manage their own rows
create policy "own bookmarks" on public.bookmarks for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own progress"  on public.progress  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own downloads" on public.downloads for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "admin read downloads" on public.downloads for select using (public.is_admin());

-- announcements: read by authenticated, write by admin
create policy "read announcements"  on public.announcements for select using (auth.role() = 'authenticated');
create policy "admin write announcements" on public.announcements for all using (public.is_admin()) with check (public.is_admin());

-- payments: users read own, admins read all (inserts happen via service role in the webhook)
create policy "own payments read" on public.payments for select using (auth.uid() = user_id or public.is_admin());

-- ===========================================================================
-- Seed: categories (resources are managed via the admin panel or a seed script)
-- ===========================================================================
insert into public.categories (slug, title, description, icon, sort_order) values
  ('getting-started', 'Getting Started', 'Decide, plan, and launch your first short-term rental the right way.', 'Rocket', 1),
  ('property-setup', 'Property Setup', 'Room-by-room checklists and inventories to outfit a guest-ready space.', 'Home', 2),
  ('guest-management', 'Guest Management', 'Screen, message, and delight guests from booking to checkout.', 'Users', 3),
  ('operations', 'Operations', 'Run turnovers, maintenance, and vendors like a professional.', 'Settings', 4),
  ('safety', 'Safety', 'Protect your property, your guests, and your income.', 'ShieldCheck', 5),
  ('finance', 'Finance', 'Calculators and trackers to keep your rental profitable.', 'Calculator', 6)
on conflict (slug) do nothing;
