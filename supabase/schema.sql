-- MESOVERSE Supabase schema
-- Run this in the Supabase SQL editor for your project.
-- Review before running in production.

create extension if not exists "pgcrypto";

-- Profiles: admin/editor identity metadata
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  display_name text,
  role text not null default 'admin' check (role in ('admin', 'editor')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Site settings (single-row style keyed config)
create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Projects
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  category text not null default 'Web Development',
  short_description text not null default '',
  full_description text not null default '',
  technologies text[] not null default '{}',
  status text not null default 'In progress' check (status in ('Completed', 'In progress', 'Experiment', 'Coming soon')),
  live_url text,
  github_url text,
  featured boolean not null default false,
  published boolean not null default true,
  image_path text,
  gallery_paths text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Journal posts
create table if not exists public.journal_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  caption text not null default '',
  description text,
  category text not null default 'New Experiments',
  image_path text,
  external_url text,
  embed_url text,
  post_date date not null default current_date,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Currently building / creative lab
create table if not exists public.currently_building (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  image_path text,
  status text not null default 'In Progress' check (status in ('In Progress', 'Experiment', 'Coming Soon')),
  category text,
  project_date date,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Journey milestones
create table if not exists public.journey_milestones (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  milestone_date text,
  sort_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Contact messages (optional storage)
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  created_at timestamptz not null default now()
);

-- updated_at trigger
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists set_profiles_updated_at on public.profiles;
create trigger set_profiles_updated_at before update on public.profiles for each row execute function public.set_updated_at();
drop trigger if exists set_site_settings_updated_at on public.site_settings;
create trigger set_site_settings_updated_at before update on public.site_settings for each row execute function public.set_updated_at();
drop trigger if exists set_projects_updated_at on public.projects;
create trigger set_projects_updated_at before update on public.projects for each row execute function public.set_updated_at();
drop trigger if exists set_journal_posts_updated_at on public.journal_posts;
create trigger set_journal_posts_updated_at before update on public.journal_posts for each row execute function public.set_updated_at();
drop trigger if exists set_currently_building_updated_at on public.currently_building;
create trigger set_currently_building_updated_at before update on public.currently_building for each row execute function public.set_updated_at();
drop trigger if exists set_journey_milestones_updated_at on public.journey_milestones;
create trigger set_journey_milestones_updated_at before update on public.journey_milestones for each row execute function public.set_updated_at();

-- Helper: admin/editor check (security definer avoids recursive RLS on profiles)
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('admin', 'editor')
  );
$$;

-- RLS
alter table public.profiles enable row level security;
alter table public.site_settings enable row level security;
alter table public.projects enable row level security;
alter table public.journal_posts enable row level security;
alter table public.currently_building enable row level security;
alter table public.journey_milestones enable row level security;
alter table public.contact_messages enable row level security;

-- Public read policies
create policy "Public read published projects" on public.projects for select using (published = true);
create policy "Public read published journal posts" on public.journal_posts for select using (published = true);
create policy "Public read published currently building" on public.currently_building for select using (published = true);
create policy "Public read published journey milestones" on public.journey_milestones for select using (published = true);
create policy "Public read site settings" on public.site_settings for select using (true);

-- Profiles: users can read own profile; admins can manage all profiles
create policy "Users read own profile" on public.profiles for select using (auth.uid() = id);
create policy "Admins manage profiles" on public.profiles for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins manage site settings" on public.site_settings for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins manage projects" on public.projects for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins manage journal posts" on public.journal_posts for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins manage currently building" on public.currently_building for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins manage journey milestones" on public.journey_milestones for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Public insert contact messages" on public.contact_messages for insert with check (true);
create policy "Admins read contact messages" on public.contact_messages for select
  using (public.is_admin());

-- Table privileges are required in addition to the row-level security policies above.
grant select on public.site_settings, public.projects, public.journal_posts, public.currently_building, public.journey_milestones
  to anon, authenticated;
grant insert, update, delete on public.site_settings, public.projects, public.journal_posts, public.currently_building, public.journey_milestones
  to authenticated;

-- Storage bucket: create in Supabase dashboard named `media` (public read).
-- Storage policies for the `media` bucket:
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do update set public = true;

drop policy if exists "Public read media" on storage.objects;
create policy "Public read media" on storage.objects
  for select using (bucket_id = 'media');

drop policy if exists "Admins insert media" on storage.objects;
create policy "Admins insert media" on storage.objects
  for insert with check (bucket_id = 'media' and public.is_admin());

drop policy if exists "Admins update media" on storage.objects;
create policy "Admins update media" on storage.objects
  for update using (bucket_id = 'media' and public.is_admin())
  with check (bucket_id = 'media' and public.is_admin());

drop policy if exists "Admins delete media" on storage.objects;
create policy "Admins delete media" on storage.objects
  for delete using (bucket_id = 'media' and public.is_admin());
