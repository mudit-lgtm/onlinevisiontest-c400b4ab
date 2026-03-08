

# Clean Up Test Cards UI + Colorful Redesign

## Problem
The test section cards are bloated with SEO-heavy descriptions that make the page messy for users. The overall look is plain and "ugly" — monochrome blue/white cards with no visual variety.

## Approach
**Keep full SEO text in hidden `<span className="sr-only">` elements** so crawlers still index it, but show only short, user-friendly content visually. Redesign cards with unique gradient colors per test, modern styling, and better visual hierarchy.

## Changes

### `src/components/VisionTestsSection.tsx`

**1. Split data: add `shortDescription` for UI, keep `description` as sr-only for SEO**

Each test gets a new `shortDescription` (1 sentence max):
- DMV: "Practice your state's DMV eye test before your appointment"
- 20/20: "Check if you have perfect 20/20 vision with a Snellen chart"
- Peripheral: "Screen for blind spots and glaucoma risk factors"
- Prescription: "Estimate your glasses prescription without a prior Rx"
- Near Vision: "Test your reading vision and presbyopia"
- Color: "Detect color blindness with Ishihara plates"

Each test also gets a unique `color` for gradient styling:
- DMV: orange/amber
- 20/20: blue
- Peripheral: green/teal
- Prescription: purple
- Near Vision: indigo
- Color: pink/rose

**2. Redesign test cards**

Replace the current plain white cards with colorful, compact cards:
- Top colored gradient strip/icon background unique per test
- Large colorful icon with a tinted circular background
- Title + short description only (1-2 lines)
- Features shown as small colored pills/chips instead of bullet list
- Bold gradient CTA button matching the card color
- Hidden `<span className="sr-only">{test.description}</span>` preserves SEO text

**3. Reduce section header text**

Trim the 3-paragraph header to just:
- H2 title (keep for SEO)
- One short subtitle visible
- Move the long paragraph to `sr-only`

**4. Compact DMV state cards**

Reduce state DMV cards: remove the long `description` paragraph, show only state name, requirement, and action links. Keep description as `sr-only`.

**5. Compact Specialized Vision section**

Keep as-is but add subtle color tints to each card.

### `src/index.css`

Add new CSS custom properties for the test card accent colors:
```css
--test-dmv: 25 95% 53%;        /* orange */
--test-acuity: 210 100% 48%;   /* blue - existing primary */
--test-peripheral: 160 84% 39%; /* teal */
--test-prescription: 270 76% 53%; /* purple */
--test-near: 230 76% 53%;      /* indigo */
--test-color: 340 82% 52%;     /* rose */
```

### `tailwind.config.ts`

Add the test accent colors to the theme so they're available as Tailwind classes.

## Visual Result

Cards will go from tall, text-heavy white boxes to compact, colorful cards with:
- Unique gradient icon backgrounds per test type
- Short 1-line descriptions
- Feature chips instead of bullet lists
- Color-matched CTA buttons
- All SEO content preserved in `sr-only` spans

