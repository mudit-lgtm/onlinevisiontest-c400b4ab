// Post-build: copies dist/index.html into dist/<slug>/index.html for every
// route in the app, so Vercel serves a real HTML file at every indexed URL
// even if the SPA rewrite is bypassed. Idempotent, fast, zero browser.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";
import { resolve, join } from "path";
import { testPages } from "../src/data/testPages";
import { dmvStates } from "../src/data/dmvStates";

const distDir = resolve("dist");
const indexPath = join(distDir, "index.html");

if (!existsSync(indexPath)) {
  console.warn("[generate-static-routes] dist/index.html not found; skipping.");
  process.exit(0);
}

const shell = readFileSync(indexPath, "utf8");

const routes = [
  ...testPages.map((p) => p.slug),
  ...dmvStates.map((s) => s.slug),
];

let written = 0;
for (const slug of routes) {
  const dir = join(distDir, slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), shell);
  written++;
}

console.log(`[generate-static-routes] wrote ${written} per-route index.html files`);
