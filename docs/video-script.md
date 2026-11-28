# 3-minute video walkthrough script — W37

Target: one take, screen + voice, 3 minutes. Record the **deployed site**
(https://portfolio-site-beta-rosy-22.vercel.app), not localhost. Suggested
recorder: OBS or a browser tab recorder at 1080p. Read naturally, don't
read word-for-word — the timings are a guide.

## 0:00–0:20 — Hook (home page, top)

> Hi, I'm Marnus, a full-stack developer. This is my portfolio — built with
> Next.js, TypeScript, Tailwind and Supabase, deployed on Vercel. In the
> next three minutes I'll show you what's on it and what's under the hood.

*Scroll slowly through the home page. Pause on the featured case study.*

## 0:20–0:50 — About + Skills

*Click About.*

> A bit about me and how I work. What matters more for this video is the
> evidence — so let's look at Skills.

*Click Skills.*

> Every skill here links to where I actually used it — a repo, a page on
> this site, or the case study. No skill list without proof.

## 0:50–1:40 — Projects + capstone case study

*Click Projects.*

> Projects are stored in Supabase and rendered server-side — nothing on
> this page is hard-coded.

*Click into the capstone case study.*

> This is the deep dive: the problem, the decisions, screenshots of the
> real running app, and what I'd do differently. It's the closest thing to
> reading my code without reading my code.

## 1:40–2:25 — The full-stack bit: admin, auth, RLS

*Navigate to /admin (show the sign-in gate).*

> Behind this page is the full-stack part. Sign in with Supabase Auth, and
> I can add, edit and delete projects — live.

*Add a quick test project, show it appear on /projects, then delete it.*

> Security is enforced in the database with row-level security: anonymous
> visitors can read projects but every write is rejected — I've documented
> the actual HTTP tests in the repo. Same for the contact form: anyone can
> submit, only I can read.

## 2:25–3:00 — Close (home or contact)

*Click Contact, then back to home.*

> The contact form saves straight to Supabase with spam protection, and my
> CV is downloadable in one click. If you like what you see, the links are
> right here — GitHub and LinkedIn — and the repo is public. Thanks for
> watching.

## Before recording

- [ ] No leftover test rows: /projects shows only the real entries, /admin inbox has no test messages (do NOT empty the projects table)
- [ ] Close other tabs, hide bookmarks bar
- [ ] Browser at 100% zoom, window 1920×1080
- [ ] One dry run with a timer
