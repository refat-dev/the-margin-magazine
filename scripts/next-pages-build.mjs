/**
 * Static export of this Next.js app for GitHub Pages.
 * usage: node scripts/next-pages-build.mjs </base> [extra paths to hide…]
 * Route handlers (app/api) and middleware need a server, so they are moved
 * aside during the export (and always restored), then the output is
 * post-processed by gh-pages.mjs. The in-browser shim emulates /api/*.
 */
import { execSync } from "node:child_process";
import { existsSync, renameSync, rmSync, readFileSync, writeFileSync } from "node:fs";

const [base, ...extra] = process.argv.slice(2);
const hide = ["app/api", "middleware.ts", ...extra].filter(existsSync);
const moved = [], restore = [];
// Optional per-project source tweaks for the static build: [[file, from, to], …]
const patches = existsSync("scripts/pages-patches.json") ? JSON.parse(readFileSync("scripts/pages-patches.json", "utf8")) : [];
try {
  for (const [file, from, to] of patches) { const src = readFileSync(file, "utf8"); restore.push([file, src]); writeFileSync(file, src.replace(from, to)); }
  for (const p of hide) { const to = `.pages-hidden-${p.replace(/\W+/g, "_")}`; rmSync(to, { recursive: true, force: true }); renameSync(p, to); moved.push([to, p]); }
  rmSync(".next", { recursive: true, force: true }); rmSync("out", { recursive: true, force: true });
  execSync("npx next build", { stdio: "inherit", env: { ...process.env, PAGES_BASE: base, NEXT_PUBLIC_PAGES: "1", NEXT_PUBLIC_SITE_URL: `https://refat-dev.github.io${base}` } });
} finally {
  for (const [file, src] of restore) writeFileSync(file, src);
  for (const [to, p] of moved) renameSync(to, p);
}
execSync(`node scripts/gh-pages.mjs out ${base}`, { stdio: "inherit" });
