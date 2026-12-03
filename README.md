# Marnus — Full-Stack Developer Portfolio

**Live site:** https://portfolio-site-beta-rosy-22.vercel.app/

**Video walkthrough (3 min):** https://drive.google.com/file/d/1xqXGJyx80GVFeP-OA3vt0YwObGY_XKWt/view?usp=sharing

**Repo access:** this repository is public, so it can be read without an invite. I don't have Tristin's GitHub username; send it and I'll add you as a collaborator straight away.

A personal portfolio built to show employers what I can actually ship: real projects, every skill backed by evidence, deployed and measurable.

## Who this site is for

I'm **Marnus**, a full-stack developer looking for **junior full-stack developer roles**. This site is my CV in running form: employers can read what I've built, see the evidence behind each skill, and get hold of me without digging.

## Getting started

Requires Node.js 22.18+ and a [Supabase](https://supabase.com) project.

```bash
npm install
cp .env.example .env.local   # fill in the two Supabase values
```

- `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` — both from Supabase → Project Settings → API. Publishable key only; the secret key never touches this app.

### Supabase setup

1. **Auth** → Users → *Add user*: create the single owner account. Then **Auth → Sign In / Providers**: turn off *Allow new users to sign up*.
2. **SQL Editor**: run the files in `supabase/` in order:
   - `0001_projects_rls.sql` — `projects` table, RLS on, public read. ⚠ Drops and recreates the table (wipes rows) — fresh setups only.
   - `0002_contact_messages.sql` — contact-form table, anyone may insert. ⚠ Also drops and recreates (wipes messages) — fresh setups only.
   - `0003_owner_only_hardening.sql` — non-destructive. Gives the owner account an `owner` role in `app_metadata` and requires it for every project write and for reading/deleting contact messages; adds a contact-form rate limit and link/email format checks. **Edit the owner email near the top first** if you are not me.
   - `0004_seed_projects.sql` — optional starter project entries (same email note).
   - `0005_hide_owner_id.sql` — hides `projects.owner_id` from anonymous readers. On an existing deployment, run it only after the current app version is live (older builds select `*`).
   - `0006_rate_limit_timestamps.sql` — non-destructive. Visitors may only send name, email and message, and the database stamps `created_at` itself, so a script cannot backdate messages to slip past the rate limit. Also indexes `projects.owner_id`.
3. Sign in at `/admin` (sign out and back in after running 0003, so the session picks up the role).

Measured RLS tests: [docs/rls-evidence.md](docs/rls-evidence.md).

```bash
npm run dev         # http://localhost:3000
npm run lint        # ESLint
npm run typecheck   # tsc --noEmit
npm test            # unit tests (node:test) for the contact-form rules
npm run build       # production build
```

CI (`.github/workflows/ci.yml`) runs lint, typecheck, tests and a build on every push and pull request.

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
- `/contact` — contact form saved to Supabase, with spam protection: a hidden honeypot field and a 3-second time-trap in the browser, plus a database rate limit (3 per address per 10 min, 30 per hour site-wide) and length/format `CHECK`s that scripts cannot skip
- `/cv` — CV download
- `/admin` — owner-only CRUD for projects and an inbox for contact messages, behind Supabase Auth (not indexed)

## Video walkthrough

**Watch:** https://drive.google.com/file/d/1xqXGJyx80GVFeP-OA3vt0YwObGY_XKWt/view?usp=sharing (3:03, shared by link, no sign-in needed).

It covers who I am, a tour of the site, the capstone case study, and how Supabase is used (auth and row level security), recorded on the live site. The script lives in [docs/video-script.md](docs/video-script.md).

### Reflection: what I would do with another two weeks

With another two weeks I would add component tests for the admin and contact pages, so the React code is covered by CI and not only the contact-form rules. I would add an email notification when a new contact message arrives, instead of checking the admin inbox. I would also move the site to a custom domain and give each project its own detail page driven by the same Supabase table. Finally, I would add a light theme with system detection, because the site is dark-only today.

## Documentation

- [docs/plan.md](docs/plan.md) — weekly plan and milestones
- [docs/rls-evidence.md](docs/rls-evidence.md) — measured row-level security tests (anonymous writes rejected)
- [docs/lighthouse.md](docs/lighthouse.md) — Lighthouse audit results, accessibility and SEO
- [docs/wireframes](docs/wireframes) — design wireframes
- [docs/video-script.md](docs/video-script.md) — video walkthrough script

## Known gaps

- No component tests yet: unit tests cover the contact-form rules only; the React pages are checked by lint, typecheck, build and manual/Lighthouse runs.
- No email notification for new contact messages — they are read in the `/admin` inbox.
- Dark theme only (no light-mode toggle).
- The site lives on a `vercel.app` URL, not a custom domain.
- The site-wide cap (30 messages per hour) means someone sending from many addresses could block the form for up to an hour. Accepted for a personal site; a per-IP limit would need an Edge function or a captcha.
- Supabase's leaked-password protection is off (a paid-plan feature). Sign-ups are disabled, so the only account is the admin's.

## AI disclosure

This project was built with help from AI coding tools, as permitted by the project brief. The design, writing and direction are mine, and I can explain any line of code in the repo on request.

## Progress

Built across weekly milestones: plan & skeleton (W32) → Supabase + admin + RLS proof (W33) → **capstone case study at [/projects/capstone](https://portfolio-site-beta-rosy-22.vercel.app/projects/capstone) (W34)** → **working contact form saving to Supabase with spam protection, [CV download](https://portfolio-site-beta-rosy-22.vercel.app/cv), about-page rewrite (W35)** → **SEO: OpenGraph metadata, sitemap, robots.txt, [Lighthouse a11y/SEO 100 across pages](docs/lighthouse.md) (W36)** → video walkthrough script + final README (W37) → **final audit (W38): owner-only RLS hardening, admin inbox, rate-limit backdating fix, tests + CI, custom 404** → final submission. Details in [docs/plan.md](docs/plan.md).
