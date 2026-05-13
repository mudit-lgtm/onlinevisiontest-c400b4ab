# Fix Indexing on Vercel + Audit Ad/SEO Issues

## Goal

Make every test get its own indexable URL with unique title/meta/H1 — so DMV state queries (Illinois, Florida, NY, NC, etc.) can each rank a dedicated page instead of all sharing `/`. Ship as **fully prerendered static HTML** so Googlebot, Bingbot, and social crawlers see real content immediately (no JS execution required). Works on Vercel without changing hosting.

**Structured markdown output, semantic HTML, and structured data help your app surface in ChatGPT, Claude, Perplexity, and other AI search tools.**  
**Social preview links on e.g. LinkedIn, Slack, WhatsApp, and X are now unique per page.**

**Static HTML snapshots are generated automatically for all Lovable apps built on our previous tech stack.**

**Pages are rendered as complete HTML before they reach the browser, so Google, ChatGPT, and Perplexity can discover your content immediately.**

## Why your current setup hurts you

Search Console proof from your report:

- `/` got 350 clicks / 6,177 impressions — only URL Google really sees
- `/#dmv-vision-test`, `/#about`, `/#faq` each got **2,262 impressions but 0 clicks** — Google treats hash fragments as the same page; users land on `/` and don't see the section
- Avg position ~11–13 → stuck at bottom of page 1 / top of page 2 because one URL competes for 30+ keywords

AdSense drop is downstream of this: page views fell from ~85/day → ~55/day in the last week. RPM is actually fine ($7–11). **Fix traffic, earnings follow.**

## Changes

### 1. Convert hash sections to real routes

New routes in `src/App.tsx`, each rendering a dedicated page component:


| Route                                                                               | Target keyword                                       | H1                                                |
| ----------------------------------------------------------------------------------- | ---------------------------------------------------- | ------------------------------------------------- |
| `/`                                                                                 | online vision test                                   | (current home)                                    |
| `/dmv-vision-test (with added redirection because this hash is indexed)`            | dmv eye test online free                             | "Free DMV Vision Test Online"                     |
| `/illinois-dmv-vision-test (with added redirection because this hash is indexed)`   | illinois dmv vision test online free (your #1 query) | "Illinois DMV Vision Test Online — Free Practice" |
| `/florida-dmv-vision-test (with added redirection because this hash is indexed)`    | dmv eye test online florida                          | "Florida DMV Eye Test Online"                     |
| `/california-dmv-vision-test (with added redirection because this hash is indexed)` | california dmv vision test                           | "California DMV Vision Test"                      |
| `/texas-dmv-vision-test (with added redirection because this hash is indexed)`      | texas dmv vision test                                | "Texas DMV Vision Test"                           |
| `/ny-dmv-vision-test (with added redirection because this hash is indexed)`         | online vision test for dmv ny                        | "NY DMV Vision Test Online"                       |
| `/nc-dmv-vision-test (with added redirection because this hash is indexed)`         | nc dmv vision test                                   | "NC DMV Vision Test"                              |
| `/sc-dmv-vision-test`                                                               | sc dmv vision test                                   | "SC DMV Vision Test"                              |
| `/mn-dmv-vision-test`                                                               | mn dmv eye test practice                             | "Minnesota DMV Eye Test Practice"                 |
| `/2020-vision-test`                                                                 | 20/20 vision test online                             | "20/20 Vision Test Online"                        |
| `/color-vision-test`                                                                | color vision test online                             | "Color Vision Test Online"                        |
| `/peripheral-vision-test`                                                           | peripheral vision test online                        | "Peripheral Vision Test Online"                   |
| `/near-vision-test`                                                                 | reading glasses test online                          | "Near Vision / Reading Glasses Test"              |
| `/binocular-vision-test`                                                            | binocular vision test online                         | "Binocular Vision Test Online"                    |
| `/prescription-vision-test`                                                         | online vision test prescription                      | "Prescription Vision Test"                        |


Each page reuses the existing `VisionTestModal` and shares the layout (Header/Footer + a state-specific intro + CTA). DMV state pages share one parameterized component fed from a `dmvStates.ts` config.

Update `Header.tsx`, `Footer.tsx`, `HeroSection.tsx`, `VisionTestsSection.tsx` to use `<Link to="/...">` instead of `#hash` anchors. Existing in-page hashes on `/` are preserved (scroll behavior unchanged).

### 2. Per-route meta via react-helmet-async

Install `react-helmet-async`. Wrap `<App>` with `<HelmetProvider>` in `main.tsx`. Each page sets its own `<title>`, `<meta name="description">`, `<link rel="canonical">`, `og:*`, and a relevant JSON-LD block (`MedicalWebPage` for tests, `FAQPage` on FAQ-bearing pages, `BreadcrumbList` everywhere). Remove the static `<link rel="canonical">` from `index.html` so each route owns its canonical (per head-meta rules).

### 3. Build-time prerendering (the SEO unlock)

Install `react-snap` (zero-config crawler-based prerender that works perfectly with Vite SPAs on Vercel — no Vite config gymnastics required).

`package.json` additions:

```json
"scripts": {
  "build": "vite build",
  "postbuild": "react-snap"
},
"reactSnap": {
  "source": "dist",
  "include": ["/", "/dmv-vision-test", "/illinois-dmv-vision-test", "/florida-dmv-vision-test", ...all routes],
  "puppeteerArgs": ["--no-sandbox"]
}
```

Update `src/main.tsx` to use `hydrateRoot` when prerendered HTML exists (react-snap convention) so client-side React picks up cleanly.

Result: every route ships as a fully rendered `dist/<route>/index.html` with real `<title>`, real `<h1>`, real body copy, real JSON-LD — no JS needed. Vercel serves these directly.

### 4. Sitemap + robots updates

- Replace `public/sitemap.xml` (currently 1 entry for `/`) with a generated `scripts/generate-sitemap.ts` listing all 16 routes.
- `public/robots.txt`: add `Sitemap: https://onlinevisiontest.vercel.app/sitemap.xml`.
- Wire `predev` + `prebuild` to run the sitemap generator.

### 5. AdSense / RPM audit & fixes

- Verify the AdSense auto-ads script is in `index.html` head (it is — confirmed `ca-pub-9275267797924945`). No removal during prerender.
- `ads.txt` already exists at `public/ads.txt` — verify content matches publisher ID.
- Add lazy loading to images, ensure LCP image (hero) preloads.
- Cap hero auto-rotate to pause on tab blur (saves CPU, improves Core Web Vitals).
- Add image `width`/`height` attributes to prevent CLS.

### 6. Things I will NOT touch

- AdSense code or publisher ID
- Existing copy in test cards (sr-only SEO content stays)
- Visual design / colors
- Backend / Lovable Cloud (none in use)

## Files


| File                                                                                   | Change                                                                                                    |
| -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `package.json`                                                                         | Add `react-helmet-async`, `react-snap`; add `postbuild`, `predev`, `prebuild` scripts; `reactSnap` config |
| `src/main.tsx`                                                                         | Wrap with `HelmetProvider`; switch to `hydrateRoot` when `#root` has children                             |
| `src/App.tsx`                                                                          | Add 15 new routes                                                                                         |
| `src/pages/TestPage.tsx`                                                               | New shared component for individual test pages                                                            |
| `src/pages/DmvStatePage.tsx`                                                           | New shared component for state DMV pages                                                                  |
| `src/data/testPages.ts`                                                                | New config: title, meta, H1, intro, schema per page                                                       |
| `src/data/dmvStates.ts`                                                                | New config: state name, official DMV link, requirements, FAQs                                             |
| `src/components/Header.tsx`, `Footer.tsx`, `HeroSection.tsx`, `VisionTestsSection.tsx` | `#hash` → `<Link to="/...">`                                                                              |
| `index.html`                                                                           | Remove static `<link rel="canonical">` (Helmet owns it now)                                               |
| `scripts/generate-sitemap.ts`                                                          | New, lists all 16 routes                                                                                  |
| `public/robots.txt`                                                                    | Add `Sitemap:` line                                                                                       |


## Expected outcome

- Within 1–3 weeks Google indexes each new URL → impressions multiply because state queries hit dedicated pages with matching H1/title.
- CTR rises (currently 5.7%) as titles match queries more precisely.
- Page views recover → AdSense earnings recover proportionally.
- Social shares (LinkedIn, FB) get correct previews (prerender = real meta in HTML).
- create a sitemap with all urls
- create proper robots.txt with sitemap
- &nbsp;

## Caveats

- React-snap takes ~30–60s during the Vercel build (acceptable).
- After deploy, manually request indexing for the new URLs in Search Console to speed up discovery.
- Ranking improvements take 2–4 weeks to fully show — not instant.