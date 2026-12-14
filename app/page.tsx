/** Front page: masthead → lead story + secondary stack → section rails → most read → newsletter band. */
import Link from "next/link";
import Masthead from "@/components/Masthead";
import PostCard from "@/components/PostCard";
import Reveal from "@/components/Reveal";
import NewsletterForm from "@/components/NewsletterForm";
import { categories, featuredPosts, listPosts, popularPosts } from "@/lib/db";

export default function Home() {
  const featured = featuredPosts();
  const lead = featured[0] ?? listPosts({ per: 1 }).rows[0];
  const latest = listPosts({ per: 8 }).rows.filter((p) => p.id !== lead?.id);
  const popular = popularPosts(5);
  const cats = categories().filter((c) => c.count > 0).slice(0, 3);
  return (
    <>
      <Masthead />
      <main className="container mt-10">
        {lead && <Reveal><PostCard p={lead} variant="hero" /></Reveal>}
        <div className="rule mt-12 grid gap-10 pt-8 lg:grid-cols-[2fr_1fr]">
          <section aria-labelledby="latest-h">
            <h2 id="latest-h" className="kicker mb-6">Latest</h2>
            <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2">{latest.slice(0, 4).map((p, i) => <Reveal key={p.id} delay={i * 0.06}><PostCard p={p} /></Reveal>)}</div>
          </section>
          <aside aria-labelledby="popular-h" className="lg:border-l lg:border-rule lg:pl-10">
            <h2 id="popular-h" className="kicker mb-2">Most read</h2>
            <ol>{popular.map((p, i) => (
              <li key={p.id} className="group flex gap-4 border-b border-rule py-4">
                <span className="font-display text-4xl font-black text-red/80">{i + 1}</span>
                <Link href={`/article/${p.slug}`} className="font-display text-lg font-bold leading-snug"><span className="headline-link">{p.title}</span></Link>
              </li>))}</ol>
          </aside>
        </div>
        {cats.map((c) => {
          const rows = listPosts({ category: c.slug, per: 3 }).rows;
          return (
            <section key={c.slug} className="rule mt-16 pt-6" aria-labelledby={`sec-${c.slug}`}>
              <div className="mb-8 flex items-baseline justify-between"><h2 id={`sec-${c.slug}`} className="font-display text-4xl font-black">{c.name}</h2><Link href={`/category/${c.slug}`} className="font-sans text-sm hover:text-red">More {c.name.toLowerCase()} →</Link></div>
              <div className="grid gap-8 md:grid-cols-3">{rows.map((p, i) => <Reveal key={p.id} delay={i * 0.08}><PostCard p={p} /></Reveal>)}</div>
            </section>
          );
        })}
        <section className="mt-20 grid items-center gap-8 bg-red p-10 text-white md:grid-cols-2 md:p-14">
          <div><p className="font-sans text-xs uppercase tracking-[0.2em] text-white/80">The Sunday Margin</p><h2 className="mt-2 font-display text-4xl font-black">One thoughtful email a week.</h2><p className="mt-3 font-serif text-white/85">Our best stories, a long read and three things worth your time. Free.</p></div>
          <NewsletterForm dark />
        </section>
      </main>
    </>
  );
}
