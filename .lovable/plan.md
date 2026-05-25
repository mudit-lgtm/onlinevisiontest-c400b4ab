# Fix indexed-pages-404, navigation, schemas, and 404 page

## Root cause of the 404 issue

The `react-snap` postbuild step is the most likely culprit. It runs Puppeteer against the freshly built `dist/`, and when it crashes or partially completes it leaves either no per-route HTML or a broken `index.html` shell. Combined with how Vercel's static handler resolves paths, direct hits like `/florida-dmv-vision-test` then return 404 even though the SPA rewrite in `vercel.json` looks correct.

Belt-and-braces fix:
1. Drop `react-snap` (incompatible with React 18 hydration and unreliable on Vercel).
2. Replace it with a tiny, reliable `postbuild` script that copies `dist/index.html` to `dist/<route>/index.html` for every route in the sitemap. This guarantees a real file at every indexed URL — no rewrite gymnastics needed.
3. Harden `vercel.json` with `cleanUrls: true`, `trailingSlash: false`, and keep the SPA rewrite as a final fallback.
4. Switch `src/main.tsx` back to plain `createRoot` (hydrateRoot is only needed if react-snap is producing prerendered DOM, which we're removing).

## Changes

### 1. Routing / hosting reliability (fixes the 404s)
- `package.json`: remove `react-snap` dep + `reactSnap` config + `postbuild` react-snap call. Add new `postbuild`: `tsx scripts/generate-static-routes.ts`.
- New `scripts/generate-static-routes.ts`: reads `testPages` + `dmvStates`, copies `dist/index.html` to `dist/<slug>/index.html` for every route. Idempotent, fast, zero browser.
- `vercel.json`: add `cleanUrls: true`, `trailingSlash: false`, keep existing rewrite.
- `src/main.tsx`: revert to `createRoot(...).render(<App />)`.

### 2. Google Search Console verification
- `public/googlec82d6afc7dc0824a.html` already exists (file-based verification — this is sufficient). Additionally re-add a `<meta name="google-site-verification" ...>` tag in `index.html` head. **I'll need the verification token string from you** if you want the meta tag too; otherwise the existing HTML file is already valid.

### 3. About / Contact navigation broken on subpages
On a test page, `href="/#about"` does navigate home, but `Index.tsx` never scrolls to the hash on mount.
- `src/pages/Index.tsx`: add `useEffect` that reads `location.hash` and smooth-scrolls to that id after mount.
- `src/components/Header.tsx`: keep current `<a href="/#about">` etc. (full-page nav from subpages is correct).
- `src/components/Footer.tsx`: change Privacy / Terms / Accessibility / Sitemap `#` placeholders so they don't break (link Sitemap to `/sitemap.xml`, others to `/#contact` fallback or remove).

### 4. Expand header navigation
- `src/components/Header.tsx`: surface the 4 most-searched tests as top-level desktop nav items (DMV, 20/20, Color, Peripheral) in addition to the dropdown. Keep the dropdown for the long tail (state DMV + remaining tests). Mobile sheet already lists everything — leave as is.

### 5. Branded 404 page
- `src/pages/NotFound.tsx`: rebuild using the site's design tokens (gradient header, Eye icon, brand colors), include:
  - Friendly headline + explanation.
  - Search-style list of the most-popular tests (DMV, 20/20, Color, state DMVs) as cards.
  - "Back to home" + "Browse all tests" CTAs.
  - Includes `<Header />` and `<Footer />` so the page feels like the rest of the site.
  - `<SEO>` with `noindex` meta + title "Page not found — VisionTest Online".

### 6. Schema audit (no errors)
Walk every JSON-LD block and fix issues:
- `index.html`: `MedicalWebPage.lastReviewed` → update to current period; ensure every `@id` matches a real URL (some still point to `/#hash` fragments that don't exist as real pages — switch to `/dmv-vision-test`, `/2020-vision-test`, etc.).
- `src/pages/TestPage.tsx` & `DmvStatePage.tsx`: add missing required `MedicalWebPage` fields (`lastReviewed`, `medicalAudience`), make sure `BreadcrumbList` items use absolute URLs (already correct), and only emit `FAQPage` schema when faqs exist (already correct).
- Verify no duplicate `@id` across blocks on the same page.

### 7. AdSense protection
- Auto-ads script stays untouched in `index.html` head. New static per-route HTML files inherit the same head (they're copies of `dist/index.html`), so ads continue to load on every URL. Traffic going to working pages instead of 404s should help, not hurt, revenue.

## Files touched
- `package.json` — drop react-snap, swap postbuild
- `vercel.json` — add cleanUrls + trailingSlash
- `src/main.tsx` — revert to createRoot
- `src/pages/Index.tsx` — hash scroll on mount
- `src/pages/NotFound.tsx` — full rebrand
- `src/components/Header.tsx` — expand top nav
- `src/components/Footer.tsx` — fix placeholder links
- `index.html` — schema cleanup + (optional) GSC meta tag
- `src/pages/TestPage.tsx`, `src/pages/DmvStatePage.tsx` — schema additions

## New files
- `scripts/generate-static-routes.ts`

## Question for you before I build
Do you want the `<meta name="google-site-verification">` tag added in `index.html` head as well? If yes, paste the verification token string (the `content="..."` value from Search Console). The existing `googlec82d6afc7dc0824a.html` file-based verification will keep working either way.
