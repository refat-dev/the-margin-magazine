import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Masthead from "@/components/Masthead";
import PostCard from "@/components/PostCard";
import Pager from "@/components/Pager";
import { getCategory, listPosts } from "@/lib/db";
export function generateMetadata({ params }: { params: { slug: string } }): Metadata { const c = getCategory(params.slug); return c ? { title: c.name, description: c.blurb } : {}; }
export default function Category({ params, searchParams }: { params: { slug: string }; searchParams: { page?: string } }) {
  const c = getCategory(params.slug); if (!c) notFound();
  const { rows, pages, page } = listPosts({ category: c.slug, page: Number(searchParams.page) || 1, per: 6 });
  return (<><Masthead compact /><main className="container mt-10 max-w-5xl">
    <p className="kicker">Section</p><h1 className="font-display text-6xl font-black">{c.name}</h1><p className="mt-3 font-serif text-xl text-mute">{c.blurb}</p>
    <div className="mt-8 border-t border-ink">{rows.map((p) => <PostCard key={p.id} p={p} variant="list" />)}</div>
    {!rows.length && <p className="py-12 font-serif text-mute">No articles in this section yet.</p>}
    <Pager page={page} pages={pages} base={`/category/${c.slug}`} /></main></>);
}
