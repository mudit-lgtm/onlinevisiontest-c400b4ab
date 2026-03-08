

# UI Polish, Hero Slider, Button Visibility & Scroll Animations

## Overview
Four changes: (1) fix button text visibility across the site, (2) add a hero image carousel with auto-sliding backgrounds, (3) add scroll-triggered fade-in animations to all sections, (4) ensure mobile responsiveness is solid.

## Changes

### 1. Hero Section with Image Carousel (`src/components/HeroSection.tsx`)

Replace the static background image with an auto-sliding carousel of themed backgrounds. Since we only have one image asset, we'll use **gradient-based slides** with different color themes (each representing a test type) that auto-rotate every 5 seconds with smooth crossfade transitions.

- 4 slides with different gradient backgrounds + overlay text themes:
  - Slide 1: DMV Test theme (orange gradient) - "Pass Your DMV Vision Test"
  - Slide 2: 20/20 Vision theme (blue gradient) - "Check Your 20/20 Vision"
  - Slide 3: Glaucoma Screening (teal gradient) - "Screen for Glaucoma"
  - Slide 4: Prescription (purple gradient) - "Get Your Prescription Estimate"
- Auto-advance with `setInterval` every 5 seconds
- Dot indicators at bottom for manual navigation
- Smooth CSS transition (opacity crossfade)
- Each slide's CTA links to the relevant test hash
- Keep existing hero content (title, trust badges, stats, right card) overlaid

### 2. Fix Button Text Visibility (Multiple files)

The issue: gradient backgrounds on buttons make text invisible when gradient colors match text color, or white text on light gradients is hard to read.

**Files affected:**
- `VisionTestsSection.tsx`: Ensure all "Start Test →" buttons have `text-white` explicitly and sufficient contrast. The `test-dmv` orange gradient needs white text. Add `font-semibold` to all CTA buttons.
- `HeroSection.tsx`: The "Explore All Tests" outline button with `text-white` on the gradient hero is fine, but ensure the secondary button text is visible.
- `TestingProcessSection.tsx`, `ComparisonSection.tsx`, `FAQSection.tsx`: Check any buttons/links for contrast.

### 3. Scroll-Triggered Fade-In Animations (`src/hooks/useScrollAnimation.ts` + all sections)

Create a custom hook using `IntersectionObserver` (no extra dependency needed):

**New file: `src/hooks/useScrollAnimation.ts`**
- Custom hook that returns a ref and `isVisible` boolean
- Uses `IntersectionObserver` with `threshold: 0.1`
- Once visible, stays visible (no re-hiding)

**Add animation keyframes to `tailwind.config.ts`:**
- `fade-up`: translateY(30px) + opacity 0 → translateY(0) + opacity 1
- `fade-in-left`, `fade-in-right` for staggered effects

**Wrap each section in `Index.tsx` or within each component:**
- Apply `opacity-0 translate-y-8` by default
- On intersection, add `animate-fade-up` class
- Stagger children within grids using `animation-delay`

### 4. Mobile Responsiveness Fixes

- `HeroSection.tsx`: Ensure carousel dots don't overflow on small screens, reduce hero min-height to `min-h-[80vh]` on mobile
- `VisionTestsSection.tsx`: Test cards grid already `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` — good
- `ComparisonSection.tsx`: Ensure table scrolls horizontally with `-webkit-overflow-scrolling: touch`
- `Footer.tsx`: Ensure link grids stack on mobile

### File Summary

| File | Change |
|------|--------|
| `src/hooks/useScrollAnimation.ts` | New hook for IntersectionObserver-based scroll detection |
| `tailwind.config.ts` | Add `fade-up`, `fade-in-left`, `fade-in-right` keyframes & animations |
| `src/components/HeroSection.tsx` | Add auto-sliding gradient carousel with 4 themed slides, dot nav, fix button contrast |
| `src/components/VisionTestsSection.tsx` | Add scroll animation wrapper, fix button text to `text-white font-semibold` |
| `src/components/AboutSection.tsx` | Add scroll animation |
| `src/components/TestingProcessSection.tsx` | Add scroll animation, fix any button contrast |
| `src/components/ComparisonSection.tsx` | Add scroll animation |
| `src/components/InternationalStandardsSection.tsx` | Add scroll animation |
| `src/components/FAQSection.tsx` | Add scroll animation, fix button contrast |
| `src/pages/Index.tsx` | No change needed if animations are within components |

