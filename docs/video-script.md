# 3-minute video walkthrough script — W37 / final submission

The brief asks for: **who you are, the site tour, the capstone case study,
and how Supabase is used (auth, RLS)**, about 3 minutes, shared as a link
(an unlisted video is fine). No webcam needed: this is a **screen recording
with voice only**.

- Record the **deployed site** (https://portfolio-site-beta-rosy-22.vercel.app), not localhost.
- Recorder: OBS Studio or SimpleScreenRecorder, 1080p, microphone on, system audio off.
- Speak naturally; don't read word for word. The timings are a guide and add up to 3:00.
- Lines in *italics* are what to do on screen; `>` lines are what to say.

## 0:00–0:25 — Who I am (home page)

*Start on the home page, at the top. Don't scroll yet.*

> Hi, I'm Marnus du Toit, an IT Programming student looking for a junior
> developer role or internship, building web apps with Next.js, TypeScript
> and Supabase. This is my portfolio — I built it myself, it's live on
> Vercel and the code is public. I'll show you the site, my capstone case
> study, and how Supabase handles logins and security underneath it.

*Scroll slowly down the home page, past the featured case study and the skills line.*

## 0:25–0:55 — Site tour: About, Skills, CV

*Click About. Scroll once.*

> The About page covers where I come from — the IT technical stream and my
> certifications — and the role I'm looking for.

*Click Skills.*

> On the Skills page every skill links to evidence — a repo, a page on this
> site, or a live app — so nothing here is just a claim.

*Hover one or two evidence links (don't open them). Click CV.*

> And my CV is one click away as a download.

## 0:55–1:35 — Projects and the capstone case study

*Click Projects. Scroll through the three entries.*

> The projects aren't hard-coded: they're rows in a Supabase table, read on
> the server, each with a screenshot and links to the live app and the repo.

*Click "Read the case study →" on the capstone entry. Scroll through it at a steady pace, pausing on the security table.*

> My capstone is this site itself, so the case study is the deep dive: the
> problem, the stack, the decisions, screenshots and what I'd do next. In
> this table every security rule is backed by a real test against the live
> database, with the result it returned.

## 1:35–2:35 — How Supabase is used: auth and RLS

*Go to /admin. You are already signed in (see checklist), so the dashboard shows.*

> This is the admin page. It's protected by Supabase Auth — sign-ups are
> switched off, so mine is the only account.

*In the add form, type a title like "Demo project" and a one-line summary. Save. Open /projects in the same tab to show it, then come back to /admin and delete it. Check /projects no longer shows it.*

> From here I can add, edit and delete projects, and the public page
> updates straight away.

*Scroll down to the Inbox.*

> Messages from the contact form land in this inbox.

> The security is in the database, not just the page. Row level security
> means anyone can read projects, but only my account — which has an owner
> role that users can't give themselves — can change them, and only I can
> read messages. A visitor's browser can't get around that, because
> Postgres itself refuses the request.

## 2:35–3:00 — Contact form and close

*Open Contact. Show the form; you don't need to send anything.*

> The contact form saves straight to Supabase. It has spam protection in
> the browser, plus a rate limit in the database, so a script can't flood
> it either.

*Go back to the home page and scroll to the footer, then stop on the GitHub and LinkedIn links.*

> Everything's in the public repo — the README has the setup steps and
> links to the security test results. Thanks for watching.

*Stop the recording.*

## Before recording

- [ ] Sign in to /admin **before** you start recording, so your password is never typed on screen
- [ ] No leftover test rows: /projects shows only the 3 real entries; the /admin inbox has no test messages (do NOT empty the projects table)
- [ ] Close other tabs and notifications; hide the bookmarks bar
- [ ] Browser at 100% zoom, window 1920×1080
- [ ] Microphone check: record 10 seconds and play it back
- [ ] One dry run with a timer (aim for 2:50–3:10)

## After recording

- [ ] If you made a demo project, check /projects again: it must be gone
- [ ] Upload as an **unlisted** YouTube video (or Google Drive with "anyone with the link can view")
- [ ] Open the link in a private window to check it plays without signing in
- [ ] W37 submission: the video link plus a 3–5 sentence reflection on what you would do with another two weeks (draft below)
- [ ] Final submission:
  - GitHub field: https://github.com/ProgrammerMarnus/portfolio-site/blob/main/README.md
  - Text box: live URL, video link, and one line on how you gave repo access (Tristin added as a collaborator)

### Reflection draft (W37) — reword in your own voice

> With another two weeks I would add component tests for the admin and
> contact pages, so the React code is covered by CI and not only the
> contact-form rules. I would add an email notification when a new contact
> message arrives, instead of checking the admin inbox. I would also move
> the site to a custom domain and give each project its own detail page
> driven by the same Supabase table. Finally, I would add a light theme
> with system detection, because the site is dark-only today.
