"use client";
/**
 * Client-side article browser used by /blog, /search and /category/[slug].
 * The server renders every published article once (static or live), and this
 * component filters by ?q= / ?category= and paginates by ?page= in the browser,
 * so the same pages work on a Node server and on static hosting (GitHub Pages).
 */
import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import type { Post } from "@/lib/db";
import PostCard from "@/components/PostCard";
import Pager from "@/components/Pager";

type Cat = { slug: string; name: string; count: number };
type Props = { posts: Post[]; mode: "blog" | "search" | "category"; categories?: Cat[]; base: string; per?: number };

function match(p: Post, q: string) {
  const t = q.toLowerCase();
  return p.title.toLowerCase().includes(t) || p.dek.toLowerCase().includes(t) || p.body.toLowerCase().includes(t);
}

function Inner({ posts, mode, categories = [], base, per = 6 }: Props) {
  const sp = useSearchParams();
  const q = (sp.get("q") ?? "").trim().slice(0, 100);
  const category = mode === "blog" ? sp.get("category") ?? "" : "";
  let rows = posts;
  if (category) rows = rows.filter((p) => p.category_slug === category);
  if (q) rows = rows.filter((p) => match(p, q));
  if (mode === "search" && !q) rows = [];
  const pages = Math.max(1, Math.ceil(rows.length / per));
  const page = Math.min(pages, Math.max(1, Number(sp.get("page")) || 1));
  const shown = mode === "search" ? rows.slice(0, 30) : rows.slice((page - 1) * per, page * per);

  return (
    <>
      {mode !== "category" && (
        <form className="mt-6 flex flex-wrap gap-3 font-sans text-sm" role="search" key={q + category}>
          <label className="sr-only" htmlFor="bq">{mode === "search" ? "Search" : "Filter by keyword"}</label>
          <input id="bq" name="q" defaultValue={q} placeholder={mode === "search" ? "Search articles…" : "Filter by keyword…"} className={`input ${mode === "search" ? "text-base" : "max-w-xs"}`} autoFocus={mode === "search"} />
          {mode === "blog" && (<>
            <label className="sr-only" htmlFor="bc">Category</label>
            <select id="bc" name="category" defaultValue={category} className="input max-w-[200px]"><option value="">All sections</option>{categories.map((c) => <option key={c.slug} value={c.slug}>{c.name} ({c.count})</option>)}</select>
          </>)}
          <button className="btn">{mode === "search" ? "Search" : "Apply"}</button>
          {mode === "blog" && (q || category) && <Link href={base} className="btn-ghost">Clear</Link>}
        </form>
      )}
      {mode === "blog" && <p className="mt-4 font-sans text-sm text-mute">{rows.length} article{rows.length === 1 ? "" : "s"}</p>}
      {mode === "search" && q && <p className="mt-6 font-sans text-sm text-mute" aria-live="polite">{rows.length} result{rows.length === 1 ? "" : "s"} for “{q}”</p>}
      <div className={mode === "category" ? "mt-8 border-t border-ink" : "mt-4"}>{shown.map((p) => <PostCard key={p.id} p={p} variant="list" />)}</div>
      {mode === "blog" && !rows.length && <p className="py-16 text-center font-serif text-xl text-mute">No articles match. Try another keyword.</p>}
      {mode === "search" && q && !rows.length && <p className="py-16 text-center font-serif text-xl text-mute">Nothing found. Try “cities” or “science”.</p>}
      {mode === "category" && !rows.length && <p className="py-12 font-serif text-mute">No articles in this section yet.</p>}
      {mode !== "search" && <Pager page={page} pages={pages} base={base} query={{ q: q || undefined, category: category || undefined }} />}
    </>
  );
}

export default function Browse(props: Props) {
  return <Suspense fallback={<p className="mt-8 font-sans text-sm text-mute">Loading articles…</p>}><Inner {...props} /></Suspense>;
}
