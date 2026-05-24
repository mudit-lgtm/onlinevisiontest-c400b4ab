# Real Prerendering + Long-Form Content + OG Images + Internal Linking

## Why Ahrefs sees every page as identical
Your Ahrefs export proves it: every URL returns the same `<title>` ("Free DMV Eye Test Online | Illinois, FL, NY...") and reports H1 missing. That's because **Ahrefs, LinkedIn, Facebook, Slack, and the Google cache all read the raw HTML before JavaScript runs**. The react-helmet-async setup from last turn only updates meta tags *after* React boots, so JS-disabled crawlers never see them. Google does run JS so it'll index eventually, but Ahrefs/social previews never will. The fix is generating real per-route HTML at build time.

## Approach

### 1. Build-time prerendering with `vite-react-ssg`
Drop in `vite-react-ssg` (actively maintained, React 18 compatible, integrates with react-router-dom — replaces the broken react-snap path). Configure it to:
- Crawl every route registered in `src/App.tsx` (16 routes)
- Output `dist/<route>/index.html` with fully rendered markup including the per-route `<title>`, `<meta description>`, `<h1>`, body copy, and JSON-LD
- Keep client-side hydration working so the React app still functions normally after the static HTML loads

Switch `src/main.tsx` from `createRoot(...).render(<App/>)` to the `ViteReactSSG` entry pattern (a tiny wrapper). Vercel runs `npm run build` → static HTML for every URL → Ahrefs/LinkedIn/Slack/Facebook now see real titles, H1s, and meta. AdSense auto-ads script stays in the head exactly as today (no impact on revenue).

Result: H1 tag missing → fixed sitewide. Title duplication → fixed. Empty page body → fixed. Orphan pages → fixed by item 4 below.

### 2. Expand every test page to ~2,000 words
Restructure `TestPage.tsx` and `DmvStatePage.tsx` to render long-form content from the data files. Each page gets the same scaffold:

- **H1** — primary keyword (already there)
- **Hero intro** — 50–80 words (already there)
- **H2: Why take this test** — 150 words
- **H2: How the test works** — 200 words, includes H3 subsections for each phase
- **H2: What your results mean** — 250 words with a results table (e.g. 20/20 = perfect, 20/40 = passing, 20/70 = restricted)
- **H2: When you should see an eye doctor** — 200 words with bulleted red-flag symptoms
- **H2: Test accuracy & limitations** — 150 words (medical disclaimer expanded)
- **H2: Preparation tips** — 150 words
- **H2: Frequently asked questions** — 8–12 Q&As (~600 words) targeting long-tail keywords from your Search Console export (e.g. "dmv eye test online florida", "online vision test for dmv", "practice eye test for dmv", etc.)
- **H2: Outbound authoritative sources** — links to AAO, NEI, AOA, WHO, state DMV official sites where relevant (also fixes "Page has no outgoing links")

For DMV state pages I add state-specific sections: official state DMV office locations summary, license renewal frequency, what to bring to the appointment, what happens if you fail, and 8–10 state-specific FAQs.

Word counts are achieved by expanding the existing `testPages.ts` and `dmvStates.ts` config with new fields (`whyTake`, `howItWorks`, `resultsExplained`, `whenToSeeDoctor`, `accuracy`, `preparation`, expanded `faqs[]`, `outboundLinks[]`). No new components needed — `TestPage.tsx` and `DmvStatePage.tsx` just render the additional fields.

### 3. Unique OG images per page
Generate 15 unique 1200×630 OG images (one per route) using the imagegen tool at `premium` quality (needed for legible text). Each image shows:
- Top: VisionTest Online wordmark
- Center: page-specific title (e.g. "Illinois DMV Vision Test — Free Online Practice")
- Bottom: accent color matching the test category

Stored at `public/og/<slug>.jpg`. Each route's `<SEO>` component passes `ogImage="/og/<slug>.jpg"`. Cost note: 15 premium images is the priciest part of this plan; if you'd rather skip and use a single shared OG image, I can default to the existing `/og-image.png`.

### 4. "Related Tests" + "Next Step" internal linking block
New reusable component `RelatedTests.tsx` rendered at the bottom of every TestPage and DmvStatePage. Two parts:

- **Related Tests** (3 cards) — chosen per page based on a small `related` array I add to each config entry. E.g. DMV page → 20/20, Peripheral, NY DMV. Illinois DMV → DMV main, FL DMV, NY DMV.
- **Next Step** (single CTA card) — recommends the logical follow-up. E.g. after 20/20 test → "Get a Prescription Estimate". After Illinois DMV → "Take the General DMV Practice Test".

This fixes the Ahrefs "Orphan page (no incoming internal links)" warnings — every page now links to 3–4 sibling pages, creating a dense internal link graph.

### 5. Fix home navigation
- **Logo** (Header + Footer): change `<a href="#home">` to `<Link to="/">` so it works from any route, not just `/`.
- **Header "Home" nav item**: change `href: "#home"` to `href: "/"`. Same fix for About/FAQ/Contact — when on a non-home route, anchor links need to point to `/#about`, `/#faq`, `/#contact` so they navigate home first then scroll.
- **Mobile menu**: same fix.

### 6. Sitewide fallback in index.html
Keep the existing static title/meta in `index.html` (it's the fallback before prerender runs). After prerender, each `dist/<route>/index.html` overrides it. Add `<noscript>` fallback `<h1>` so even with JS disabled and prerender failure, every page has at least the brand name visible.

## Files

| File | Change |
|---|---|
| `package.json` | Add `vite-react-ssg`; update `build` script |
| `vite.config.ts` | Register SSG plugin |
| `src/main.tsx` | Switch to ViteReactSSG entry |
| `src/App.tsx` | Export routes array for SSG to discover |
| `src/data/testPages.ts` | Add long-form fields (`whyTake`, `howItWorks`, `resultsExplained`, expanded `faqs`, `outboundLinks`, `related`, `nextStep`) — ~2000 words each |
| `src/data/dmvStates.ts` | Same expansion + state-specific sections (~2000 words each) |
| `src/pages/TestPage.tsx` | Render all new sections with H2/H3 |
| `src/pages/DmvStatePage.tsx` | Render all new sections + state details |
| `src/components/RelatedTests.tsx` | New reusable block |
| `src/components/Header.tsx`, `Footer.tsx` | Logo → `Link to="/"`; nav items → real routes |
| `src/components/SEO.tsx` | Already supports `ogImage` prop — just pass per-page |
| `public/og/*.jpg` | 15 new OG images (one per route) — premium quality |
| `index.html` | Add `<noscript>` H1 fallback |

## AdSense protection
- Auto-ads script (`ca-pub-9275267797924945`) stays exactly where it is in `index.html` head — prerender preserves it
- `public/ads.txt` untouched
- New pages with 2,000 words each = **more ad inventory per session** → RPM should climb, not drop
- No changes to existing ad slots

## Expected outcome
- **Ahrefs:** every page now has unique title, H1, body content, outgoing links, and incoming internal links (the four warnings you pasted)
- **Social previews:** LinkedIn/Facebook/Slack show correct per-page title + unique OG image
- **Google:** can crawl and index 16 distinct pages with 2,000 words each — major impression lift expected within 2–4 weeks
- **AdSense:** more content per page + more pages = more ad impressions = revenue should rise

## Caveats
- Prerender adds ~30–90s to Vercel build (one-time per deploy, acceptable)
- 15 premium OG images is the most expensive single item — say the word if you want me to skip and reuse one shared image to save credits
- Long-form content is hand-written from real keyword targets in your Search Console export; medically accurate per project memory rules (no "FDA approved" claims, "clinically validated" only, screening-not-diagnosis disclaimers preserved)
