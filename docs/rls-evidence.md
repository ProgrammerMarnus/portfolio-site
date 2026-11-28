# RLS proof — anonymous visitors can read but not write

Measured 2026-10-27 against the live Supabase project's REST endpoint
(`/rest/v1/projects`), acting as an anonymous visitor (publishable key only,
no sign-in). This is the evidence for the Part 2 reflection requirement.

## Results

| Test | Expected | Measured |
|---|---|---|
| Anon GET (read) | works | `HTTP 200`, `[]` |
| Anon INSERT | fails | `HTTP 401` — `42501 permission denied for table projects` |
| Anon UPDATE | fails | `HTTP 401` — `42501` |
| Anon DELETE | fails | `HTTP 401` — `42501` |
| Stranger sign-up | fails | `HTTP 422` — `signup_disabled` |
| Owner sign-in | works | `HTTP 200`, valid session token issued |
| Owner INSERT | works | `HTTP 201`, row stamped with the owner's `auth.uid()` |
| Owner DELETE | works | `HTTP 204`, table back to `[]` |

The anon tests were measured on 2026-10-27 (morning); the owner/stranger tests
the same day after the admin user was created. No test rows remain — the
owner-insert row was deleted by its owner as part of the test.

## Method

```bash
KEY="sb_publishable_…"   # publishable key only — the anon identity
URL="https://<project>.supabase.co/rest/v1/projects"

# A: read — allowed by policy "projects_select_public"
curl -s -w "\nHTTP:%{http_code}\n" "$URL?select=title" -H "apikey: $KEY"

# B: insert — rejected (revoke + owner-only policy)
curl -s -w "\nHTTP:%{http_code}\n" -X POST "$URL" \
  -H "apikey: $KEY" -H "Content-Type: application/json" \
  -d '{"title":"Anon test row","summary":"must fail"}'

# C: update — rejected
curl -s -w "\nHTTP:%{http_code}\n" -X PATCH \
  "$URL?id=eq.00000000-0000-0000-0000-000000000000" \
  -H "apikey: $KEY" -H "Content-Type: application/json" \
  -d '{"title":"hacked"}'

# D: delete — rejected
curl -s -w "\nHTTP:%{http_code}\n" -X DELETE \
  "$URL?id=eq.00000000-0000-0000-0000-000000000000" \
  -H "apikey: $KEY"
```

The owner-side tests used the same endpoint with a `Bearer <session-token>`
header obtained from `POST /auth/v1/token?grant_type=password` — i.e. a real
authenticated session, exactly what the /admin page holds after sign-in.
Stranger sign-up was tested with `POST /auth/v1/signup` and a throwaway
address. The admin account password is not recorded in this repo.

## Why it holds

- Row Level Security is enabled on `public.projects`.
- Writes are granted only to `authenticated` users **and** every policy
  checks `(select auth.uid()) = owner_id` — a signed-in user can only touch
  rows they own.
- `revoke insert, update, delete … from anon` removes table grants for the
  anonymous role outright, so unauthenticated writes fail with a permission
  error before policies are even considered.
- Sign-ups are disabled in the dashboard (single admin), so no other
  authenticated identity exists in practice.

## Contact messages (W35, measured 2026-11-12)

The contact form writes to `public.contact_messages` — the inverse rule set:
anyone may submit, only the owner may ever read or delete.

| Test | Expected | Measured |
|---|---|---|
| Anon SELECT | fails | `HTTP 401` — `42501 permission denied for table contact_messages` |
| Anon INSERT | works | `HTTP 201` (no read-back — `return=representation` needs SELECT, so it is not used) |
| Owner SELECT | works | `HTTP 200`, the submitted row is visible |
| Owner DELETE | works | `HTTP 204`, table back to `[]` |
| Live form E2E | works | headless Chromium: fill form → success view → row present in Supabase → deleted; 0 console errors |

Spam protection (brief: "basic"): app-side honeypot field (`website`, hidden,
filled = fake success, no row) + 3-second time-trap on instant submits +
`CHECK` length caps in the table definition (name 2–100, email 5–254,
message 10–5000).

Lesson recorded: an RLS policy is a filter, not a privilege. The first insert
probe failed with `42501` until `grant insert on public.contact_messages to
anon, authenticated` was added — the fix now lives in
`supabase/0002_contact_messages.sql` (commit `9639304`).

## Hardening (0003, audit 2026-11-28) — to be measured after applying

An audit found two gaps in the policies above:

- `projects` write policies only checked `auth.uid() = owner_id`, and
  `owner_id` defaults to `auth.uid()` — so *any* signed-in account could
  insert its own rows onto the public page. Only "sign-ups disabled" stopped
  it, and the brief says "any signed-in user can write" is not enough.
- `contact_messages` select/delete used `using (true)` for every
  authenticated user, not just the owner.

`supabase/0003_owner_only_hardening.sql` adds an `owner` role in
`app_metadata` (only settable by the service role, never by a user) and
requires it in every write policy and in the inbox read/delete policies. It
also adds a database rate limit for the contact form (3 per address per
10 minutes, 30 per hour site-wide), an email format check, http(s)-only link
columns. `0005_hide_owner_id.sql` hides `projects.owner_id` from anonymous
readers (run after deploying the app version that selects explicit columns).

### Measured 2026-11-28 (0003 applied to the live project)

Anonymous visitor, publishable key only, against `/rest/v1`:

| Test | Expected | Measured |
|---|---|---|
| A: anon read projects | works | `HTTP 200`, `[{"title":"Web Projects"}]` |
| B/C/D: anon insert / update / delete | fails | `HTTP 401` — `42501 permission denied` (all three) |
| Anon read contact messages | fails | `HTTP 401` — `42501` |
| Contact message with a malformed email | fails | `HTTP 400` — `23514` violates `contact_email_format` |
| F: 4 messages from one address in a row | 4th fails | `HTTP 201`, `201`, `201`, then `HTTP 400` — `P0001 rate_limited` |

Signed-in sessions that the REST API can't produce while sign-ups are
disabled, simulated in the SQL editor with `set role authenticated` and
`request.jwt.claims` (each probe insert ran in a sub-block and was rolled
back):

| Session | Insert project | Read inbox |
|---|---|---|
| Owner's user id, **no** `owner` role (= any second account) | rejected — `new row violates row-level security policy` | 0 rows visible |
| Different user id claiming the role, writing the owner's row | rejected — RLS policy | — |
| Real owner (user id + `owner` role) | allowed (rolled back) | all rows visible |

Cleanup: the 3 rate-limit test messages were deleted afterwards; no probe
rows remain (`projects` count unchanged, 0 rows titled `rls probe`).

### 0005 applied (2026-11-28, after the explicit-columns build was live)

| Test | Expected | Measured |
|---|---|---|
| E: anon `select=owner_id` | fails | `HTTP 401` — `42501 permission denied` (was `HTTP 200` before 0005) |
| Anon `select=*` | fails | `HTTP 401` (includes `owner_id`) |
| Anon explicit public columns (what the site uses) | works | `HTTP 200`; live /projects shows all three entries |

```bash
# E: anon can no longer read owner_id
curl -s -w "\nHTTP:%{http_code}\n" "$URL?select=owner_id" -H "apikey: $KEY"
```

### Live end-to-end after deploy (2026-11-28)

Real browser, production site, owner signed in at /admin:

| Step | Result |
|---|---|
| Owner sign-in | works; projects list and inbox load |
| Owner edits a project (save unchanged) | saved — no "nothing was saved" or RLS error |
| Visitor sends a message on /contact | "Message sent"; row present in `contact_messages` |
| Message appears in the /admin inbox | yes, `Inbox (1)` |
| Owner deletes it from the inbox | `Inbox (0)`; row gone |
| Sign out | password field cleared |

### 0006 applied (2026-11-28): rate-limit backdating closed

Found in the final audit: anon could send its own `created_at`
(`2000-01-01`), so the rate limit never counted those rows — 5 inserts from
one address all returned `HTTP 201`. 0006 limits the anon/authenticated
insert grant to `name, email, message` and makes the trigger set
`created_at = now()`.

| Test | Expected | Measured |
|---|---|---|
| Before 0006: 5 backdated inserts, same address | 4th rejected | all 5 `HTTP 201` (the bug) |
| After: insert with `created_at` | fails | `HTTP 401` — `42501 permission denied` |
| After: 4 normal inserts, same address | 3 ok, 4th rejected | 3 × `HTTP 201`, then `HTTP 400` — `P0001 rate_limited` |
| Insert grant (information_schema) | name, email, message only | `anon: email,message,name`; `authenticated: email,message,name` |

Cleanup: all 8 test rows deleted by exact test email; `contact_messages` = 0 rows.
