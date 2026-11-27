-- 0003: owner-only hardening (audit fixes, W38).
-- NON-destructive: safe to run on the live project; no table is dropped.
-- Run once in Supabase Dashboard → SQL Editor, AFTER 0001 and 0002.
-- Then sign out of /admin and back in, so the session token carries the
-- new owner role.
--
-- What it fixes:
--   1. 0001's write policies only checked "you own the row you write", so a
--      second account (if sign-ups were ever re-enabled) could insert its own
--      rows onto the public Projects page. Writes now also require the
--      `owner` role in app_metadata — which only the service role / this
--      SQL editor can set, never a user.
--   2. 0002's read/delete policies on contact_messages were `using (true)` for
--      ANY signed-in user. Now owner role only.
--   3. Server-side spam protection: a rate-limit trigger, because the
--      honeypot and time-trap run in the browser and a script calling the
--      REST endpoint skips them.
--   4. Defence in depth: link columns must be http(s) (or a site path) and
--      the email column must look like an email.
-- Hiding projects.owner_id from anonymous readers is in 0005, which must run
-- only AFTER the app version that selects explicit columns is deployed.

begin;

-- ---------------------------------------------------------------------------
-- Owner role. app_metadata is not writable by users, unlike user_metadata.
-- ---------------------------------------------------------------------------
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"owner"}'::jsonb
where email = 'marnusdutoit1508@gmail.com';

create or replace function public.is_site_owner()
returns boolean
language sql
stable
set search_path = ''
as $$
  select coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'owner', false);
$$;

revoke execute on function public.is_site_owner() from public, anon;
grant execute on function public.is_site_owner() to authenticated;

-- ---------------------------------------------------------------------------
-- projects: owner-only writes, new case-study column, safe links.
-- ---------------------------------------------------------------------------
alter table public.projects add column if not exists case_study_url text;

alter table public.projects drop constraint if exists projects_links_safe;
alter table public.projects add constraint projects_links_safe check (
  (live_url is null or live_url ~* '^https?://')
  and (repo_url is null or repo_url ~* '^https?://')
  and (image_url is null or image_url ~* '^(https?://|/[^/])')
  and (case_study_url is null or case_study_url ~ '^/[^/]')
);

drop policy if exists "projects_insert_owner" on public.projects;
create policy "projects_insert_owner"
  on public.projects for insert
  to authenticated
  with check ((select auth.uid()) = owner_id and (select public.is_site_owner()));

drop policy if exists "projects_update_owner" on public.projects;
create policy "projects_update_owner"
  on public.projects for update
  to authenticated
  using ((select auth.uid()) = owner_id and (select public.is_site_owner()))
  with check ((select auth.uid()) = owner_id and (select public.is_site_owner()));

drop policy if exists "projects_delete_owner" on public.projects;
create policy "projects_delete_owner"
  on public.projects for delete
  to authenticated
  using ((select auth.uid()) = owner_id and (select public.is_site_owner()));

-- ---------------------------------------------------------------------------
-- contact_messages: owner-only read/delete, email shape, rate limit.
-- ---------------------------------------------------------------------------
alter table public.contact_messages drop constraint if exists contact_email_format;
alter table public.contact_messages add constraint contact_email_format
  check (email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$');

drop policy if exists contact_select_owner on public.contact_messages;
create policy contact_select_owner
  on public.contact_messages for select
  to authenticated
  using ((select public.is_site_owner()));

drop policy if exists contact_delete_owner on public.contact_messages;
create policy contact_delete_owner
  on public.contact_messages for delete
  to authenticated
  using ((select public.is_site_owner()));

create index if not exists contact_messages_created_at_idx
  on public.contact_messages (created_at desc);

-- Max 3 messages per address per 10 minutes, and 30 site-wide per hour.
-- SECURITY DEFINER so it can count rows the anon role cannot read.
-- The app maps the 'rate_limited' error to a friendly message.
create or replace function public.contact_rate_limit()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (
    select count(*) from public.contact_messages
    where lower(email) = lower(new.email)
      and created_at > now() - interval '10 minutes'
  ) >= 3 then
    raise exception 'rate_limited' using errcode = 'P0001';
  end if;

  if (
    select count(*) from public.contact_messages
    where created_at > now() - interval '1 hour'
  ) >= 30 then
    raise exception 'rate_limited' using errcode = 'P0001';
  end if;

  return new;
end;
$$;

revoke execute on function public.contact_rate_limit() from public, anon, authenticated;

drop trigger if exists contact_rate_limit on public.contact_messages;
create trigger contact_rate_limit
  before insert on public.contact_messages
  for each row execute function public.contact_rate_limit();

commit;
