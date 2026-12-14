/** Section page — every published article in one category, paginated client-side. */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Masthead from "@/components/Masthead";
import Browse from "@/components/Browse";
import { categories, getCategory, listPosts } from "@/lib/db";
export const generateStaticParams = () => categories().map((c) => ({ slug: c.slug }));
export function generateMetadata({ params }: { params: { slug: string } }): Metadata { const c = getCategory(params.slug); return c ? { title: c.name, description: c.blurb } : {}; }
export default function Category({ params }: { params: { slug: string } }) {
  const c = getCategory(params.slug); if (!c) notFound();
  const { rows } = listPosts({ category: c.slug, per: 500 });
  return (<><Masthead compact /><main className="container mt-10 max-w-5xl">
    <p className="kicker">Section</p><h1 className="font-display text-6xl font-black">{c.name}</h1><p className="mt-3 font-serif text-xl text-mute">{c.blurb}</p>
    <Browse posts={rows} mode="category" base={`/category/${c.slug}`} />
  </main></>);
}
