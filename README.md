# Marnus — Full-Stack Developer Portfolio

**Live site:** https://portfolio-site-beta-rosy-22.vercel.app/

A personal portfolio built to show employers what I can actually ship: real projects, every skill backed by evidence, deployed and measurable.

## Who this site is for

I'm **Marnus**, a full-stack developer looking for **junior full-stack developer roles**. This site is my CV in running form: employers can read what I've built, see the evidence behind each skill, and get hold of me without digging.

## Getting started

Requires Node.js and a [Supabase](https://supabase.com) project.

```bash
npm install
cp .env.example .env.local   # fill in the two Supabase values
```

- `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` — both from Supabase → Project Settings → API. Publishable key only; the secret key never touches this app.
- Apply `supabase/0001_projects_rls.sql` in the Supabase SQL editor — it creates the `projects` table with owner-only row-level security (write tests in [docs/rls-evidence.md](docs/rls-evidence.md)).

```bash
npm run dev   # http://localhost:3000
```

## Secrets

No secrets are committed. Credentials live in `.env.local`, which is gitignored — the repo shows variable *names* only (`.env.example`), never values.

## Tech stack

- [Next.js](https://nextjs.org) (App Router) + React + TypeScript
- Tailwind CSS
- Supabase (Postgres, Auth, Row Level Security)
- Deployed on [Vercel](https://vercel.com)

## Pages

- `/` — home: who I am, what I build, featured case study
- `/about` — my story and how I work
- `/projects` — projects, including the capstone case study
- `/skills` — every skill with a link to evidence
- `/contact` — contact form (saved to Supabase, Part 2)
- `/cv` — CV download
- `/admin` — owner-only CRUD for projects, behind Supabase Auth

## Video walkthrough

A 3-minute video walkthrough of the live site is part of the final submission (W37). It is shared as a private/unlisted link for the marker only, per the project brief; the recording script lives in [docs/video-script.md](docs/video-script.md).

## Documentation

- [docs/plan.md](docs/plan.md) — weekly plan and milestones
- [docs/rls-evidence.md](docs/rls-evidence.md) — measured row-level security tests (anonymous writes rejected)
- [docs/lighthouse.md](docs/lighthouse.md) — Lighthouse audit results, accessibility and SEO
- [docs/wireframes](docs/wireframes) — design wireframes
- [docs/video-script.md](docs/video-script.md) — video walkthrough script

## AI disclosure

This project was built with help from AI coding tools, as permitted by the project brief. The design, writing and direction are mine, and I can explain any line of code in the repo on request.

## Progress

Built across weekly milestones: plan & skeleton (W32) → Supabase + admin + RLS proof (W33) → **capstone case study at [/projects/capstone](https://portfolio-site-beta-rosy-22.vercel.app/projects/capstone) (W34)** → **working contact form saving to Supabase with spam protection, [CV download](https://portfolio-site-beta-rosy-22.vercel.app/cv), about-page rewrite (W35)** → **SEO: OpenGraph metadata, sitemap, robots.txt, [Lighthouse a11y/SEO 100 across pages](docs/lighthouse.md) (W36)** → video walkthrough script + final README (W37) → final submission. Details in [docs/plan.md](docs/plan.md).
