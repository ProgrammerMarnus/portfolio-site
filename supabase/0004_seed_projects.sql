-- 0004: project entries for the Projects page (brief W34: capstone + two
-- others, each with a description and a screenshot).
-- Run after 0003. Safe to re-run: rows are only added if the title is new,
-- and the existing "Web Projects" row only gains a screenshot if it has
-- none. Edit or delete any of them afterwards from /admin.
--
-- The SQL editor has no signed-in user (auth.uid() is null), so owner_id is
-- looked up from the owner's account explicitly.

with owner as (
  select id from auth.users where email = 'marnusdutoit1508@gmail.com'
)
insert into public.projects
  (owner_id, title, summary, live_url, repo_url, image_url, case_study_url, sort_order)
select owner.id, v.title, v.summary, v.live_url, v.repo_url, v.image_url, v.case_study_url, v.sort_order
from owner,
  (values
    (
      'This site — portfolio capstone',
      'Full-stack Next.js + TypeScript + Tailwind site with Supabase Auth, owner-only row level security, an admin CRUD page and a spam-protected contact form. Featured case study.',
      'https://portfolio-site-beta-rosy-22.vercel.app',
      'https://github.com/ProgrammerMarnus/portfolio-site',
      '/case-study/home-viewport.png',
      '/projects/capstone',
      0
    ),
    (
      'Cura Health — practice dashboard',
      'Patient and appointment manager for small clinics (my W29–W30 capstone): Next.js 16 Server Actions, Supabase Auth and row level security per clinic, a Postgres exclusion constraint against double-booking, and Recharts charts of patient growth and appointment status. Demo login is in the repo README.',
      'https://nextjs-dashboard-w1hn.vercel.app',
      'https://github.com/ProgrammerMarnus/nextjs-dashboard',
      '/projects/cura-health.png',
      null,
      2
    )
  ) as v(title, summary, live_url, repo_url, image_url, case_study_url, sort_order)
where not exists (select 1 from public.projects p where p.title = v.title);

update public.projects
set image_url = coalesce(image_url, '/projects/web-projects.png')
where title = 'Web Projects';
