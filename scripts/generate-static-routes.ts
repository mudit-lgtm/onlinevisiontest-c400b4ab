// Post-build: writes dist/<slug>/index.html for every route so Vercel serves a
// real HTML file at every indexed URL.
//
// Each route file gets its OWN <title>, meta description, canonical and
// Open Graph / Twitter tags in the raw HTML, instead of a copy of the homepage
// head. Homepage-only JSON-LD (ItemList, FAQPage, HowTo, etc.) is kept only on
// "/". The language-alternate tags that pointed every page at the homepage are
// removed. Managed tags carry data-rh="true" so react-helmet-async replaces them
// on the client instead of adding duplicates.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";
import { resolve, join } from "path";
import { testPages } from "../src/data/testPages";
import { dmvStates } from "../src/data/dmvStates";

const SITE_URL = "https://onlinevisiontest.vercel.app";
const distDir = resolve("dist");
const indexPath = join(distDir, "index.html");

if (!existsSync(indexPath)) {
  console.warn("[generate-static-routes] dist/index.html not found; skipping.");
  process.exit(0);
}

const shell = readFileSync(indexPath, "utf8");

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

interface Route {
  path: string; // "" for home, otherwise slug
  title: string;
  description: string;
}

// Homepage values come from the shell itself (kept in index.html).
const homeTitle = (shell.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? "").trim();
const homeDesc = shell.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";

const routes: Route[] = [
  { path: "", title: homeTitle, description: homeDesc },
  ...testPages.map((p) => ({ path: p.slug, title: esc(p.title), description: esc(p.metaDescription) })),
  ...dmvStates.map((s) => ({ path: s.slug, title: esc(s.title), description: esc(s.metaDescription) })),
];

// JSON-LD blocks that describe the homepage only.
const HOME_ONLY_TYPES = ["ItemList", "MedicalWebPage", "FAQPage", "SoftwareApplication", "HowTo", "BreadcrumbList"];

function setMeta(html: string, attr: "name" | "property", key: string, value: string): string {
  const re = new RegExp(`<meta ${attr}="${key}" content="[^"]*"\\s*/?>`);
  const tag = `<meta data-rh="true" ${attr}="${key}" content="${value}" />`;
  return re.test(html) ? html.replace(re, tag) : html.replace("</head>", `    ${tag}\n  </head>`);
}

function buildHead(route: Route): string {
  const url = route.path ? `${SITE_URL}/${route.path}` : `${SITE_URL}/`;
  const ogImage = route.path ? `${SITE_URL}/og/${route.path}.png` : `${SITE_URL}/og/home.png`;
  const ogImageExists = existsSync(join(distDir, "og", `${route.path || "home"}.png`));
  const image = ogImageExists ? ogImage : `${SITE_URL}/og-image.png`;

  let html = shell;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${route.title}</title>`);
  html = setMeta(html, "name", "description", route.description);
  html = setMeta(html, "property", "og:title", route.title);
  html = setMeta(html, "property", "og:description", route.description);
  html = setMeta(html, "property", "og:url", url);
  html = setMeta(html, "property", "og:image", image);
  html = setMeta(html, "name", "twitter:title", route.title);
  html = setMeta(html, "name", "twitter:description", route.description);
  html = setMeta(html, "name", "twitter:image", image);
  html = html.replace(/\s*<meta name="twitter:url" content="[^"]*"\s*\/?>/, "");

  // Remove language alternates that pointed every page at the homepage.
  html = html.replace(/\s*<link rel="alternate" hreflang="[^"]*" href="[^"]*"\s*\/?>/g, "");

  // Self-referencing canonical in the raw HTML.
  html = html.replace(/\s*<link[^>]*rel="canonical"[^>]*>/g, "");
  html = html.replace("</head>", `    <link data-rh="true" rel="canonical" href="${url}" />\n  </head>`);

  if (route.path) {
    html = html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>\s*/g, (block, body) => {
      try {
        const data = JSON.parse(body);
        return HOME_ONLY_TYPES.includes(data["@type"]) ? "" : block;
      } catch {
        return block;
      }
    });
  }

  return html;
}

let written = 0;
for (const route of routes) {
  const html = buildHead(route);
  if (route.path) {
    const dir = join(distDir, route.path);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "index.html"), html);
  } else {
    writeFileSync(indexPath, html);
  }
  written++;
}

console.log(`[generate-static-routes] wrote ${written} route HTML files with per-route head tags`);
