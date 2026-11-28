-- 0006: close a rate-limit bypass found in the final audit (2026-11-28).
-- Non-destructive. Run after 0003.
--
-- The bypass: anon could send its own `created_at` (e.g. 2000-01-01). The
-- rate limit only counts rows from the last 10 minutes / hour, so backdated
-- rows were never counted — 5 inserts from one address all returned 201.
--
-- Fix, two layers:
--   1. Column-level grant: visitors may only supply name, email and message;
--      id and created_at always come from the table defaults.
--   2. The trigger stamps created_at = now() itself before counting, so even
--      a role that can write created_at cannot backdate a message.
-- Also: index projects.owner_id (Performance Advisor: unindexed foreign key).

begin;

revoke insert on public.contact_messages from anon, authenticated;
grant insert (name, email, message) on public.contact_messages to anon, authenticated;

create or replace function public.contact_rate_limit()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  new.created_at := now();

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

create index if not exists projects_owner_id_idx on public.projects (owner_id);

commit;
