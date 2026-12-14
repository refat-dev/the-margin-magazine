import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Masthead from "@/components/Masthead";
import PostCard from "@/components/PostCard";
import { getAuthor, listPosts, authors } from "@/lib/db";
/** Pre-render every page at build time (used by the static GitHub Pages export). */
export const generateStaticParams = () => authors().map((a) => ({ slug: a.slug }));
export function generateMetadata({ params }: { params: { slug: string } }): Metadata { const a = getAuthor(params.slug); return a ? { title: a.name, description: a.bio } : {}; }
export default function Author({ params }: { params: { slug: string } }) {
  const a = getAuthor(params.slug); if (!a) notFound();
  const { rows, total } = listPosts({ author: a.slug, per: 50 });
  return (<><Masthead compact /><main className="container mt-12 max-w-5xl">
    <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
      <span className="grid h-28 w-28 shrink-0 place-items-center rounded-full font-display text-4xl font-black text-white" style={{ background: a.color }}>{a.name.split(" ").map((x) => x[0]).join("")}</span>
      <div><p className="kicker">{a.role}</p><h1 className="font-display text-5xl font-black">{a.name}</h1><p className="mt-2 max-w-2xl font-serif text-lg text-mute">{a.bio}</p><p className="mt-2 font-sans text-sm text-mute">{total} articles</p></div>
    </div>
    <div className="mt-10 border-t border-ink">{rows.map((p) => <PostCard key={p.id} p={p} variant="list" />)}</div></main></>);
}
