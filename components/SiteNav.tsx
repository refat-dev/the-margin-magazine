"use client";
/** Sticky section nav (categories) with search field; shrinks to a compact bar with mini logo on scroll. */
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function SiteNav({ cats }: { cats: { slug: string; name: string }[] }) {
  const path = usePathname(), router = useRouter();
  const [stuck, setStuck] = useState(false), [open, setOpen] = useState(false);
  useEffect(() => { const on = () => setStuck(scrollY > 260); on(); addEventListener("scroll", on, { passive: true }); return () => removeEventListener("scroll", on); }, []);
  useEffect(() => setOpen(false), [path]);
  return (
    <nav aria-label="Sections" className={`sticky top-0 z-40 border-b border-rule bg-paper/95 backdrop-blur transition-shadow ${stuck ? "shadow-[0_8px_24px_-18px_rgba(0,0,0,.5)]" : ""}`}>
      <div className="container flex h-14 items-center gap-6 font-sans text-sm">
        <Link href="/" className={`font-display text-xl font-black transition-all duration-500 ${stuck ? "w-auto opacity-100" : "w-0 overflow-hidden opacity-0"}`}>TM</Link>
        <ul className="hidden flex-1 items-center gap-6 md:flex">
          <li><Link href="/blog" className={`hover:text-red ${path === "/blog" ? "text-red" : ""}`}>Latest</Link></li>
          {cats.map((c) => <li key={c.slug}><Link href={`/category/${c.slug}`} className={`hover:text-red ${path === `/category/${c.slug}` ? "text-red" : ""}`}>{c.name}</Link></li>)}
          <li><Link href="/about" className="hover:text-red">About</Link></li>
        </ul>
        <form role="search" className="ml-auto flex items-center border-b border-ink" onSubmit={(e) => { e.preventDefault(); const q = new FormData(e.currentTarget).get("q"); router.push(`/search?q=${encodeURIComponent(String(q))}`); }}>
          <label htmlFor="nav-q" className="sr-only">Search articles</label>
          <input id="nav-q" name="q" placeholder="Search…" className="w-32 bg-transparent py-1 outline-none sm:w-44" />
          <button aria-label="Submit search" className="px-1">→</button>
        </form>
        <Link href="/newsletter" className="hidden bg-red px-3 py-1.5 font-semibold text-white transition hover:bg-red-dark sm:inline-block">Subscribe</Link>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="m-sections" aria-label="Sections menu">☰</button>
      </div>
      {open && <ul id="m-sections" className="container grid grid-cols-2 gap-2 pb-4 font-sans md:hidden"><li><Link href="/blog">Latest</Link></li>{cats.map((c) => <li key={c.slug}><Link href={`/category/${c.slug}`}>{c.name}</Link></li>)}<li><Link href="/about">About</Link></li><li><Link href="/newsletter">Subscribe</Link></li></ul>}
    </nav>
  );
}
