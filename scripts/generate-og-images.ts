// Generates unique 1200x630 OG images for every route into public/og/<slug>.png
// plus a default public/og-image.png. Runs at prebuild. Requires `magick` (ImageMagick).
import { execSync } from "child_process";
import { mkdirSync, writeFileSync, existsSync } from "fs";
import { resolve } from "path";
import { testPages } from "../src/data/testPages";
import { dmvStates } from "../src/data/dmvStates";

const outDir = resolve("public/og");
mkdirSync(outDir, { recursive: true });

const accentColors: Record<string, [string, string]> = {
  "test-dmv":          ["#f59e0b", "#b45309"],
  "test-acuity":       ["#3b82f6", "#1e3a8a"],
  "test-color":        ["#ec4899", "#9d174d"],
  "test-peripheral":   ["#10b981", "#065f46"],
  "test-prescription": ["#8b5cf6", "#5b21b6"],
  "test-near":         ["#06b6d4", "#155e75"],
  "dmv-state":         ["#d97706", "#7c2d12"],
  "default":           ["#0ea5e9", "#0c4a6e"],
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function svg(title: string, subtitle: string, colors: [string, string]) {
  const [c1, c2] = colors;
  // Crude line-wrap at ~26 chars
  const words = title.split(/\s+/);
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > 26) { lines.push(cur.trim()); cur = w; }
    else { cur = (cur + " " + w).trim(); }
  }
  if (cur) lines.push(cur);
  const titleSvg = lines.slice(0, 3).map((l, i) =>
    `<text x="80" y="${260 + i * 90}" font-family="Helvetica,Arial,sans-serif" font-size="76" font-weight="800" fill="#ffffff">${esc(l)}</text>`
  ).join("");
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${c1}"/>
      <stop offset="100%" stop-color="${c2}"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <circle cx="1050" cy="540" r="220" fill="#ffffff" opacity="0.08"/>
  <circle cx="1050" cy="540" r="120" fill="#ffffff" opacity="0.08"/>
  <text x="80" y="140" font-family="Helvetica,Arial,sans-serif" font-size="32" font-weight="600" fill="#ffffff" opacity="0.85">VisionTest Online</text>
  <rect x="80" y="170" width="80" height="6" fill="#ffffff" opacity="0.9"/>
  ${titleSvg}
  <text x="80" y="570" font-family="Helvetica,Arial,sans-serif" font-size="28" font-weight="500" fill="#ffffff" opacity="0.9">${esc(subtitle)}</text>
</svg>`;
}

function render(slug: string, title: string, subtitle: string, accent: string) {
  const colors = accentColors[accent] ?? accentColors.default;
  const svgPath = `/tmp/og-${slug}.svg`;
  const pngPath = resolve(outDir, `${slug}.png`);
  writeFileSync(svgPath, svg(title, subtitle, colors));
  execSync(`magick -background none "${svgPath}" -resize 1200x630 "${pngPath}"`, { stdio: "pipe" });
}

// Per test page
for (const p of testPages) {
  render(p.slug, p.h1, "Free • Clinically validated • Results in 5 min", p.accent);
}
// Per DMV state
for (const s of dmvStates) {
  render(s.slug, s.h1, `${s.state} DMV — ${s.acuityRequirement}`, "dmv-state");
}
// Home (default)
render("home", "Free Online Vision Test", "Clinically validated eye screening", "default");
// Also copy home as /public/og-image.png for legacy/default fallback
execSync(`cp "${resolve(outDir, "home.png")}" "${resolve("public/og-image.png")}"`);

console.log(`[generate-og-images] wrote ${testPages.length + dmvStates.length + 1} OG images`);
