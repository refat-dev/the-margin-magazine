/**
 * Article teaser in several editorial variants. The cover is an original
 * generative composition in the post's colour (no stock imagery).
 * Hover: headline underline draws, cover shapes shift.
 */
import Link from "next/link";
import type { Post } from "@/lib/db";
import { fmtDate, readMins } from "@/lib/format";
import { coverPhotos, photoUrl } from "@/lib/images";

export function Cover({ p, className = "", priority = false, w = 900 }: { p: Pick<Post, "cover" | "id" | "title"> & { slug?: string }; className?: string; priority?: boolean; w?: number }) {
  const r = (n: number) => ((p.id * 9301 + n * 49297) % 233280) / 233280;
  const photo = p.slug ? coverPhotos[p.slug] : undefined;
  // Seeded articles have an Unsplash photo; new CMS articles use the generated colour cover.
  if (photo) return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: p.cover }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={photoUrl(photo, w)} srcSet={[w / 2, w, w * 2].map((x) => `${photoUrl(photo, Math.round(x))} ${Math.round(x)}w`).join(", ")} sizes="(max-width: 768px) 100vw, 60vw"
        alt={photo.alt} loading={priority ? "eager" : "lazy"} decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
    </div>
  );
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: p.cover }} role="img" aria-label={`Illustration for “${p.title}”`}>
      <span className="absolute rounded-full bg-white/15 transition-transform duration-700 group-hover:scale-110" style={{ width: `${50 + r(1) * 40}%`, aspectRatio: "1", left: `${r(2) * 60}%`, top: `${-20 + r(3) * 40}%` }} />
      <span className="absolute bg-black/15 transition-transform duration-700 group-hover:translate-x-4" style={{ width: `${20 + r(4) * 25}%`, height: "120%", left: `${10 + r(5) * 50}%`, top: "-10%", transform: `rotate(${-20 + r(6) * 40}deg)` }} />
      <span className="absolute bottom-3 left-3 font-display text-5xl font-black text-white/25">{p.title[0]}</span>
    </div>
  );
}

export default function PostCard({ p, variant = "default" }: { p: Post; variant?: "default" | "hero" | "list" | "compact" }) {
  if (variant === "hero") return (
    <article className="group grid gap-6 lg:grid-cols-[1.3fr_1fr]">
      <Link href={`/article/${p.slug}`} tabIndex={-1} aria-hidden><Cover p={p} className="aspect-[16/10]" /></Link>
      <div className="flex flex-col justify-center">
        <Link href={`/category/${p.category_slug}`} className="kicker">{p.category}</Link>
        <h2 className="mt-3 font-display text-4xl font-bold leading-[1.05] md:text-5xl"><Link href={`/article/${p.slug}`} className="headline-link">{p.title}</Link></h2>
        <p className="mt-4 font-serif text-xl text-mute">{p.dek}</p>
        <p className="mt-5 font-sans text-xs uppercase tracking-wider text-mute">By <Link href={`/author/${p.author_slug}`} className="text-ink hover:text-red">{p.author}</Link> · {readMins(p.body)} min read</p>
      </div>
    </article>
  );
  if (variant === "list") return (
    <article className="group grid grid-cols-[1fr_120px] gap-5 border-b border-rule py-6 sm:grid-cols-[1fr_200px]">
      <div>
        <p className="kicker">{p.category}</p>
        <h3 className="mt-2 font-display text-2xl font-bold leading-tight"><Link href={`/article/${p.slug}`} className="headline-link">{p.title}</Link></h3>
        <p className="mt-2 hidden font-serif text-mute sm:block">{p.dek}</p>
        <p className="mt-3 font-sans text-xs text-mute">{p.author} · {fmtDate(p.published_at)}</p>
      </div>
      <Link href={`/article/${p.slug}`} tabIndex={-1} aria-hidden><Cover p={p} className="aspect-[4/3]" /></Link>
    </article>
  );
  if (variant === "compact") return (
    <article className="group border-t border-rule py-4">
      <p className="kicker">{p.category}</p>
      <h3 className="mt-1 font-display text-lg font-bold leading-snug"><Link href={`/article/${p.slug}`} className="headline-link">{p.title}</Link></h3>
    </article>
  );
  return (
    <article className="group">
      <Link href={`/article/${p.slug}`} tabIndex={-1} aria-hidden><Cover p={p} className="aspect-[3/2]" /></Link>
      <p className="kicker mt-4">{p.category}</p>
      <h3 className="mt-2 font-display text-2xl font-bold leading-tight"><Link href={`/article/${p.slug}`} className="headline-link">{p.title}</Link></h3>
      <p className="mt-2 font-serif text-mute">{p.dek}</p>
      <p className="mt-3 font-sans text-xs text-mute">{p.author} · {readMins(p.body)} min</p>
    </article>
  );
}
