# The Margin — Blogging & Editorial Website 

> **Live demo:** https://refat-dev.github.io/the-margin-magazine/  
> **Repository:** https://github.com/refat-dev/the-margin-magazine

## GitHub Pages deployment

The live demo is a static build published from the `gh-pages` branch:

```bash
npm install
npm run build:pages   # static build for https://refat-dev.github.io/the-margin-magazine/
```

`build:pages` builds the site under the `/the-margin-magazine/` base path and runs `scripts/gh-pages.mjs`, which prefixes the base path and adds `scripts/gh-shim.js`.

GitHub Pages can't run server code, so on the live demo the shim handles the `/api/*` calls in the browser. Forms, validation and the other flows still work, but the data is saved in your browser's localStorage, and every message says "(Demo mode: saved in your browser.)". To store real submissions on a server, deploy the normal Node build (`npm run build` + `npm start`), as described below.

## Editor CMS

The editor dashboard (`/admin`: login, writing and editing articles, subscribers, CSV export) needs the Node server and the SQLite database. It is not available on the static GitHub Pages demo. To use it, self-host with `npm run build && npm start` (see the environment variables in `.env.example`).


A full-stack editorial magazine with a built-in **CMS / admin dashboard**, **authentication**, a **SQLite database**, search and filtering, author profiles, related posts, an RSS feed and **newsletter subscriptions**.

## Public site
| Page | Features |
|---|---|
| Front page `/` | Animated newspaper masthead, lead story, latest grid, "Most read" (by real view counts), section rails, newsletter band |
| All articles `/blog` | Keyword + section filters (server-side, URL-driven), pagination |
| Article `/article/[slug]` | Drop cap, pull quotes, table of contents, reading-progress bar, share/copy, author bio, related posts, view counter, NewsArticle JSON-LD |
| Section `/category/[slug]` · Author `/author/[slug]` | Filtered lists, author profile |
| Search `/search?q=` | Full-text search over title, standfirst and body |
| Newsletter `/newsletter` · About & contact `/about` | Subscribe form; team; newsroom contact form |
| `/rss.xml`, `/sitemap.xml`, `/robots.txt`, 404, error and loading states | — |

## Admin / CMS (`/admin`)
- **Sign-in**: credentials from `ADMIN_EMAIL` / `ADMIN_PASSWORD`. The session is an **HMAC-signed HttpOnly cookie** (Web Crypto). Every `/admin/*` route is protected by `middleware.ts`, and every server action re-checks the session
- **Dashboard**: published/draft counts, subscribers, total views, most-viewed list, newest subscribers, newsroom messages
- **Articles**: list with filter, publish/draft toggle, edit, delete (with confirmation)
- **Editor**: title, slug (auto-generated if empty, de-duplicated), standfirst, Markdown-lite body with a **live preview** tab, section, author, cover colour picker, featured/published flags, inline validation errors
- **Subscribers**: list, remove, **CSV export**

## Data
SQLite through Node's built-in **`node:sqlite`** (requires **Node ≥ 22.13**), so there are no native modules and no external database to set up. On first run the database file (`DATABASE_FILE`, default `./data/margin.db`) is created and seeded with 10 articles, 5 sections and 4 authors. All queries use prepared statements. Article bodies are rendered by a small escaped Markdown renderer (`lib/markdown.ts`), so admin input can't inject HTML/JS.

To scale to Postgres, replace `lib/db.ts` (e.g. with Prisma or Drizzle). Pages and actions only use its exported functions.

## Motion
GSAP letter-by-letter **masthead reveal** with drawing rules · Framer Motion **page transitions** (`app/template.tsx`) and **scroll reveals** · headline underline-draw hovers · generative covers that shift on hover · sticky nav that reveals a mini logo · reading-progress bar. All of it respects `prefers-reduced-motion`.

## Stack
Next.js 14 (App Router, Server Components, Server Actions, Route Handlers, Middleware) · TypeScript · Tailwind CSS · Framer Motion · GSAP · node:sqlite · self-hosted Playfair Display, Source Serif 4 and Inter.

## Run
```bash
npm install
cp .env.example .env.local     # set ADMIN_EMAIL, ADMIN_PASSWORD, SESSION_SECRET
npm run dev                    # http://localhost:3010   (admin: /admin)
npm run build && npm start
```
Deploy to a Node host with a persistent disk (Render, Railway, Fly.io or a VPS) so the SQLite file survives restarts. Node may print an "ExperimentalWarning" for SQLite; this is expected.
