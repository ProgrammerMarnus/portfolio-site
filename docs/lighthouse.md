# Lighthouse audit — W36

Measured 2026-11-16 against the local production build
(`npm run build` + `npm run start`, Next.js 16.4.3), headless Chromium,
Lighthouse CLI, mobile emulation (default preset). Target from the brief:
**a11y and SEO ≥ 90**.

## Results

| Page      | Accessibility | SEO |
|-----------|---------------|-----|
| `/`       | 100           | 100 |
| `/projects` | 100         | 100 |
| `/contact` | 100 (was 96) | 100 |

## Method

```bash
npm run build && npm run start
npx lighthouse http://localhost:3000/<page> \
  --only-categories=accessibility,seo \
  --chrome-flags="--headless" \
  --output=json --output-path=lh-<page>.json --quiet
```

## Fix applied

The first contact run scored 96: the only failing audit was
`color-contrast` on the form helper text (`text-neutral-500` on the dark
background). Fixed by moving all small-print/caption text from
`text-neutral-500` to `text-neutral-400` across `contact-form.tsx`,
`admin/page.tsx`, `projects/capstone/page.tsx` and `skills/page.tsx`
(same class of element on pages not yet audited — fixed for consistency).
Re-run: 100.

## SEO work in the same week

- `metadataBase` + OpenGraph + Twitter card metadata in `src/app/layout.tsx`
- `src/app/sitemap.ts` — all seven public pages, `/admin` excluded
- `src/app/robots.ts` — allow all crawlers, disallow `/admin`, sitemap linked
- Verified rendered output: `og:title`, `og:description`, `og:url`,
  `og:image` (1440×900) and `robots.txt`/`sitemap.xml` all served correctly
  from the production build.
