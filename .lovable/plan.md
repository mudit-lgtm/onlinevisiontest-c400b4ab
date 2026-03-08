

# Search Data Analysis & Optimization Plan

## Key Findings from 28-Day Search Data

### Traffic Breakdown by Test Category

**DMV Vision Test (DOMINANT - 85%+ of all traffic)**
- Total clicks from DMV-related queries: ~110+ clicks
- Top queries: "dmv eye test online free" (38 clicks, pos 3.37), "illinois dmv vision test online free" (25 clicks, pos 1.38), "free dmv eye test online" (11 clicks)
- Massive impression volume: 1,213+ for top query alone
- State-specific: Illinois dominates, Florida has decent impressions (42-48), NY and SC moderate

**Peripheral/Visual Field Test (SMALL but viable)**
- "visual field test online free" (5 clicks, pos 10.09), "peripheral vision test online" (4 clicks, pos 10.44)
- Combined impressions: ~300+ across related queries
- Position 9-11 range = room to improve to page 1

**Color Vision Test (ZERO traffic)**
- No color blindness queries appear in the entire dataset
- Zero clicks, zero impressions for color-related terms

**Prescription/Glasses Test (ZERO clicks, some impressions)**
- "free online eye exam for glasses" (0 clicks, 95 impressions, pos 12.36)
- "free online vision test prescription" (0 clicks, 37 impressions, pos 13.22)
- Position 12-19 = page 2, not generating clicks

**Near Vision/Reading Test (NEAR ZERO)**
- "near vision test online" (0 clicks, 6 impressions, pos 17.83)
- Negligible search volume

**20/20 Vision Test (ZERO clicks, moderate impressions)**
- "20/20 vision test online" (0 clicks, 66 impressions, pos 13.32)
- "vision test online free" (2 clicks, 77 impressions, pos 11.60)
- All on page 2+

### Specialized Tests Performance
- **Binocular Vision Test**: 0 clicks, 19 impressions (pos 11.79) - negligible
- **Contrast Sensitivity/VCS Test**: "free vcs test online" 0 clicks, 26 impressions (pos 11.77) - negligible
- **Double Vision Test**: 0 clicks, 54 impressions (pos 48.13) - too far back
- **Astigmatism Test**: Not appearing at all

---

## Recommendations

### REMOVE (Safe to Remove - No Traffic Impact)
None of the tests should be fully removed from the page since they still provide topical authority. However, the following can be **deprioritized** (moved lower, made smaller):

1. **Color Vision Test** - Zero queries in entire dataset. Keep but move to "Specialized" section
2. **Binocular Vision Test** (specialized card) - Negligible, keep as-is in specialized section
3. **Contrast Sensitivity/VCS Test** (specialized card) - Negligible, keep as-is
4. **Astigmatism Test** (specialized card) - Not appearing at all, keep as-is

### ENHANCE (High Priority)

**1. DMV Vision Test - Make it the #1 featured test**
- Reorder test grid: DMV test FIRST (currently 4th)
- Add more state-specific content (California appearing: "dmv eye test online california" 11 impressions, Texas: "vision test dmv texas" 3 impressions, NC: "dmv eye test online nc" 10 impressions)
- Add CDL vision test content ("cdl vision test" 19 impressions)
- Add "DMV eye test practice" / "practice" language more prominently (multiple "practice" queries)
- Add content for "dmv eye test machine" queries (16 impressions)

**2. Peripheral/Visual Field Test - Push to page 1**
- Currently positions 9-11, close to page 1
- Add "glaucoma test online free" content (13 impressions, pos 9.38)
- Enhance with "free online visual field test for glaucoma" (102 impressions, pos 9.41!)
- This is a BIG opportunity: 102 impressions at position 9.4

**3. Prescription/Glasses Test - Improve from page 2**
- "free online eye exam for glasses" has 95 impressions at pos 12 - close to page 1
- Add "without previous prescription" language (28 impressions)
- Add "contact lens" angle ("free online contact lens exam" queries appearing)

---

## Implementation Plan

### File: `src/components/VisionTestsSection.tsx`

**1. Reorder test cards: DMV first, then 20/20, Peripheral, Prescription, Near Vision, Color**

Current order: 20/20 → Color → Peripheral → DMV → Prescription → Near
New order: DMV → 20/20 → Peripheral → Prescription → Near → Color

**2. Enhance DMV test card**
- Change badge from "DMV Prep" to "Most Popular"
- Move current "Most Popular" badge from 20/20 to something else
- Add features: "Practice DMV Eye Test Machine", "CDL Vision Test"
- Add more states to DMV section: California, Texas, North Carolina, Minnesota

**3. Enhance Peripheral Vision test card**
- Add "Glaucoma Test Online Free" to features
- Update description to target "free online visual field test for glaucoma" (102 impressions!)

**4. Add new states to DMV section**

Add California, Texas, North Carolina to the state-specific DMV grid (currently only IL, FL, NY, SC):

| State | Query Evidence |
|-------|---------------|
| California | "dmv eye test online california" 11 imp |
| Texas | "vision test dmv texas" 3 imp |
| North Carolina | "dmv eye test online nc" 10 imp, "vision test nc dmv" 3 imp |
| Minnesota | "mn dmv eye test practice" 1 click |

### File: `src/components/FAQSection.tsx`

Add DMV-practice-focused FAQs:
- "How do I practice for the DMV eye test machine?"
- "What is the CDL vision test requirement?"
- "Can I take the California DMV vision test online?"

### File: `index.html`

- Update ItemList schema to reflect new test order (DMV first)
- Add schema entries for new state DMV tests
- Update meta description to lead with DMV content

### File: `src/components/Header.tsx`

- Add California, Texas, NC DMV links to navigation dropdown

### Summary of Changes

| File | Change |
|------|--------|
| `VisionTestsSection.tsx` | Reorder tests (DMV first), enhance DMV/Peripheral descriptions, add CA/TX/NC/MN to state grid |
| `FAQSection.tsx` | Add 3-4 new DMV practice FAQs |
| `index.html` | Reorder ItemList schema, update meta description, add new FAQ schemas |
| `Header.tsx` | Add new state links to DMV dropdown |

### Expected Impact
- DMV test prominence increase → better CTR on existing impressions
- Peripheral/glaucoma content enhancement → push from pos 9-10 to top 5
- New state pages → capture CA, TX, NC DMV traffic
- No traffic lost from deprioritizing Color Vision test (zero queries)

