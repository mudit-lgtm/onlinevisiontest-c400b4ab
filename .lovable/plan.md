

# Add Crawlable Hash Links to Navigation

## Problem
Currently, navigation links for vision tests and DMV tests use JavaScript `onClick` handlers (`<button>` and `<DropdownMenuItem onClick={...}>`). Google crawlers cannot execute JavaScript click handlers, so these links are invisible to search engines. The hash URLs exist in the code but are never rendered as actual `<a href>` tags.

## Solution
Convert all test links from `<button onClick>` / `<DropdownMenuItem onClick>` to proper `<a href="#hash">` anchor tags. The existing `useEffect` hash listener in `VisionTestsSection.tsx` already handles opening modals from hash changes, so the links will work both for users and crawlers.

## Changes

### 1. `src/components/Header.tsx`
- **Desktop dropdown**: Change `DropdownMenuItem` items to render as `<a href={test.hash}>` tags instead of using `onClick` handlers. The hash change will trigger the existing `handleHashChange` listener.
- **Mobile menu**: Replace `<button onClick>` elements with `<a href={test.hash}>` tags for both vision test and DMV test lists.
- Remove the `handleTestClick` logic from Header since hash navigation handles modal opening.

### 2. `src/components/Footer.tsx`
- Add `hash` property to `visionTestLinks`, `dmvTestLinks`, and `serviceLinks` arrays (e.g., `hash: "#2020-vision-test"`).
- Replace `<button onClick>` elements with `<a href={link.hash}>` anchor tags throughout all footer link lists.
- Remove the `handleTestClick`, `selectedTest`, `isModalOpen`, and `VisionTestModal` from Footer since hash navigation handles it.

### 3. `src/components/VisionTestsSection.tsx`
- Ensure the "Start Test" buttons on test cards also use `<a href="#hash">` where possible, or at minimum set `window.location.hash` on click so crawlers see the hash in the DOM.
- The existing `handleHashChange` useEffect already listens for hash changes, so this will work seamlessly.

## Hash Mapping (already defined in VisionTestsSection)
| Link | Hash |
|------|------|
| DMV Vision Test | `#dmv-vision-test` |
| 20/20 Vision Test | `#2020-vision-test` |
| Color Vision Test | `#color-vision-test` |
| Peripheral Vision Test | `#peripheral-vision-test` |
| Prescription Test | `#prescription-vision-test` |
| Near Vision Test | `#near-vision-test` |
| Illinois DMV | `#illinois-dmv-vision-test` |
| Florida DMV | `#florida-dmv-vision-test` |
| California DMV | `#california-dmv-vision-test` |
| Texas DMV | `#texas-dmv-vision-test` |
| New York DMV | `#ny-dmv-vision-test` |
| North Carolina DMV | `#nc-dmv-vision-test` |
| South Carolina DMV | `#sc-dmv-vision-test` |
| Minnesota DMV | `#mn-dmv-vision-test` |

## SEO Benefit
Google will see real `<a href>` links in the HTML, allowing it to discover and index all test pages via hash fragments. This also improves internal linking signals.

