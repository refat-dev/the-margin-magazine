/** All articles with category + text filter (server-side, URL driven) and pagination. */
import type { Metadata } from "next";
import Link from "next/link";
import Masthead from "@/components/Masthead";
import PostCard from "@/components/PostCard";
import Pager from "@/components/Pager";
import { categories, listPosts } from "@/lib/db";
export const metadata: Metadata = { title: "All articles" };
export default function Blog({ searchParams }: { searchParams: { page?: string; category?: string; q?: string } }) {
  const { rows, pages, page, total } = listPosts({ page: Number(searchParams.page) || 1, per: 6, category: searchParams.category, q: searchParams.q });
  return (
    <>
      <Masthead compact />
      <main className="container mt-10 max-w-5xl">
        <h1 className="font-display text-5xl font-black">All articles</h1>
        <form className="mt-6 flex flex-wrap gap-3 font-sans text-sm" role="search">
          <label className="sr-only" htmlFor="bq">Filter by keyword</label><input id="bq" name="q" defaultValue={searchParams.q} placeholder="Filter by keyword…" className="input max-w-xs" />
          <label className="sr-only" htmlFor="bc">Category</label>
          <select id="bc" name="category" defaultValue={searchParams.category ?? ""} className="input max-w-[200px]"><option value="">All sections</option>{categories().map((c) => <option key={c.slug} value={c.slug}>{c.name} ({c.count})</option>)}</select>
          <button className="btn">Apply</button>{(searchParams.q || searchParams.category) && <Link href="/blog" className="btn-ghost">Clear</Link>}
        </form>
        <p className="mt-4 font-sans text-sm text-mute">{total} article{total === 1 ? "" : "s"}</p>
        <div className="mt-4">{rows.map((p) => <PostCard key={p.id} p={p} variant="list" />)}</div>
        {!rows.length && <p className="py-16 text-center font-serif text-xl text-mute">No articles match. Try another keyword.</p>}
        <Pager page={page} pages={pages} base="/blog" query={{ q: searchParams.q, category: searchParams.category }} />
      </main>
    </>
  );
}
