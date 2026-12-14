import type { Metadata } from "next";
import Masthead from "@/components/Masthead";
import PostCard from "@/components/PostCard";
import { listPosts } from "@/lib/db";
export const metadata: Metadata = { title: "Search", robots: { index: false } };
export default function Search({ searchParams }: { searchParams: { q?: string } }) {
  const q = (searchParams.q ?? "").trim().slice(0, 100);
  const { rows, total } = q ? listPosts({ q, per: 30 }) : { rows: [], total: 0 };
  return (<><Masthead compact /><main className="container mt-10 max-w-4xl">
    <h1 className="font-display text-5xl font-black">Search</h1>
    <form className="mt-6 flex gap-3" role="search"><label htmlFor="sq" className="sr-only">Search</label><input id="sq" name="q" defaultValue={q} placeholder="Search articles…" className="input text-base" autoFocus /><button className="btn">Search</button></form>
    {q && <p className="mt-6 font-sans text-sm text-mute" aria-live="polite">{total} result{total === 1 ? "" : "s"} for “{q}”</p>}
    <div className="mt-2">{rows.map((p) => <PostCard key={p.id} p={p} variant="list" />)}</div>
    {q && !rows.length && <p className="py-16 text-center font-serif text-xl text-mute">Nothing found. Try “cities” or “science”.</p>}
  </main></>);
}
