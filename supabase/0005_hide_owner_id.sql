-- 0005: anonymous visitors may read every projects column except owner_id
-- (the owner's auth user id). Non-destructive.
--
-- ORDER MATTERS: run this only after the app version whose Projects page
-- selects explicit columns is live. An older build that runs
-- `select("*")` as anon fails with "permission denied" once this is applied.

revoke select on public.projects from anon;
grant select (id, title, summary, live_url, repo_url, image_url, case_study_url, sort_order, created_at)
  on public.projects to anon;
