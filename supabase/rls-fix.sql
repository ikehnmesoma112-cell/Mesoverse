-- MESOVERSE RLS fix migration
-- Run this if you already ran supabase/schema.sql before this fix.
-- It replaces the recursive profiles admin policy with a security-definer helper.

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

drop policy if exists "Admins manage profiles" on public.profiles;
drop policy if exists "Users read own profile" on public.profiles;
create policy "Users read own profile" on public.profiles for select using (auth.uid() = id);
create policy "Admins manage profiles" on public.profiles for all
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins manage site settings" on public.site_settings;
create policy "Admins manage site settings" on public.site_settings for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Admins manage projects" on public.projects;
create policy "Admins manage projects" on public.projects for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Admins manage journal posts" on public.journal_posts;
create policy "Admins manage journal posts" on public.journal_posts for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Admins manage currently building" on public.currently_building;
create policy "Admins manage currently building" on public.currently_building for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Admins manage journey milestones" on public.journey_milestones;
create policy "Admins manage journey milestones" on public.journey_milestones for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Admins read contact messages" on public.contact_messages;
create policy "Admins read contact messages" on public.contact_messages for select using (public.is_admin());
-- Storage policies for existing setups (run in Supabase SQL editor if needed)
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

-- Table privileges are required in addition to the row-level security policies above.
grant select on public.site_settings, public.projects, public.journal_posts, public.currently_building, public.journey_milestones
  to anon, authenticated;
grant insert, update, delete on public.site_settings, public.projects, public.journal_posts, public.currently_building, public.journey_milestones
  to authenticated;
