/** Article page: header, cover, ToC, drop-cap body, author bio, share, related posts, view counter, JSON-LD. */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { addView, fmtDate, getAuthor, getPost, readMins, relatedPosts, listPosts } from "@/lib/db";
/** Pre-render every page at build time (used by the static GitHub Pages export). */
export const generateStaticParams = () => listPosts({ per: 500 }).rows.map((p) => ({ slug: p.slug }));
import { headings, render } from "@/lib/markdown";
import PostCard, { Cover } from "@/components/PostCard";
import { Progress, Share } from "@/components/ArticleChrome";
import NewsletterForm from "@/components/NewsletterForm";

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getPost(params.slug);
  return p && p.published ? { title: p.title, description: p.dek, openGraph: { type: "article", title: p.title, description: p.dek, publishedTime: p.published_at, authors: [p.author] } } : { title: "Not found" };
}

export default function Article({ params }: { params: { slug: string } }) {
  const p = getPost(params.slug);
  if (!p || !p.published) notFound();
  if (!process.env.PAGES_BASE) addView(p.id); // view counter only on the live server
  const a = getAuthor(p.author_slug)!;
  const toc = headings(p.body);
  const jsonLd = { "@context": "https://schema.org", "@type": "NewsArticle", headline: p.title, description: p.dek, datePublished: p.published_at, dateModified: p.updated_at, author: { "@type": "Person", name: p.author } };
  return (
    <article>
      <Progress />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="container max-w-4xl pt-14 text-center">
        <Link href={`/category/${p.category_slug}`} className="kicker">{p.category}</Link>
        <h1 className="mt-4 font-display text-4xl font-black leading-[1.05] md:text-6xl">{p.title}</h1>
        <p className="mx-auto mt-5 max-w-2xl font-serif text-xl italic text-mute">{p.dek}</p>
        <p className="mt-6 font-sans text-xs uppercase tracking-wider text-mute">By <Link href={`/author/${p.author_slug}`} className="text-ink hover:text-red">{p.author}</Link> · {fmtDate(p.published_at)} · {readMins(p.body)} min read</p>
      </header>
      <Cover p={p} className="container mt-10 aspect-[21/9] max-w-6xl" />
      <div className="container mt-12 grid max-w-6xl gap-12 lg:grid-cols-[200px_1fr_200px]">
        <aside className="hidden lg:block">
          {toc.length > 0 && <nav aria-label="In this article" className="sticky top-24 font-sans text-sm"><p className="kicker mb-3">In this article</p><ol className="space-y-2 border-l border-rule pl-4">{toc.map((h) => <li key={h.id}><a href={`#${h.id}`} className="text-mute hover:text-red">{h.text}</a></li>)}</ol></nav>}
        </aside>
        <div className="max-w-[680px]">
          <div className="article-body" dangerouslySetInnerHTML={{ __html: render(p.body) }} />
          <div className="mt-10 border-t border-rule pt-6"><Share title={p.title} /></div>
          <div className="mt-10 flex gap-5 border-y border-ink py-8">
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full font-display text-2xl font-black text-white" style={{ background: a.color }}>{a.name.split(" ").map((x) => x[0]).join("")}</span>
            <div><p className="font-sans text-xs uppercase tracking-wider text-mute">About the author</p><Link href={`/author/${a.slug}`} className="font-display text-2xl font-bold hover:text-red">{a.name}</Link><p className="mt-1 font-serif text-mute">{a.bio}</p></div>
          </div>
        </div>
        <aside className="hidden lg:block"><div className="sticky top-24 bg-ink p-5 text-paper"><p className="font-display text-xl font-bold">Enjoying this?</p><p className="mt-2 font-serif text-sm text-paper/70">Get our best stories every Sunday.</p><div className="mt-4"><NewsletterForm dark /></div></div></aside>
      </div>
      <section className="container mt-20" aria-labelledby="rel"><h2 id="rel" className="rule mb-8 pt-6 font-display text-3xl font-black">Read next</h2>
        <div className="grid gap-8 md:grid-cols-3">{relatedPosts(p).map((r) => <PostCard key={r.id} p={r} />)}</div></section>
    </article>
  );
}
