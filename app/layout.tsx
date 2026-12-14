import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { categories } from "@/lib/db";
import SiteNav from "@/components/SiteNav";
import NewsletterForm from "@/components/NewsletterForm";

export const dynamic = "force-dynamic"; // content is edited live in the CMS
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3010"),
  title: { default: "The Margin — Independent Journalism on Technology, Cities, Science & Culture", template: "%s · The Margin" },
  description: "The Margin is an independent, reader-funded magazine publishing thoughtful journalism on technology, cities, science, culture and work.",
  openGraph: { siteName: "The Margin", type: "website" },
  alternates: { types: { "application/rss+xml": "/rss.xml" } },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const cats = categories();
  return (
    <html lang="en">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:bg-ink focus:px-3 focus:py-2 focus:text-paper">Skip to content</a>
        <SiteNav cats={cats} />
        <div id="main">{children}</div>
        <footer className="mt-24 bg-ink text-paper">
          <div className="container grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <p className="font-display text-5xl font-black">The Margin</p>
              <p className="mt-4 max-w-md font-serif text-paper/70">Slow journalism for fast times. Independent, ad-free and funded by readers.</p>
              <div className="mt-6 max-w-md"><NewsletterForm dark /></div>
            </div>
            <div className="font-sans text-sm"><p className="kicker mb-4">Sections</p><ul className="space-y-2">{cats.map((c) => <li key={c.slug}><Link className="text-paper/70 hover:text-paper" href={`/category/${c.slug}`}>{c.name}</Link></li>)}</ul></div>
            <div className="font-sans text-sm"><p className="kicker mb-4">The Margin</p><ul className="space-y-2 text-paper/70">
              <li><Link href="/about" className="hover:text-paper">About & contact</Link></li><li><Link href="/blog" className="hover:text-paper">All articles</Link></li>
              <li><Link href="/newsletter" className="hover:text-paper">Newsletter</Link></li><li><Link href="/rss.xml" className="hover:text-paper">RSS feed</Link></li><li><Link href="/admin" className="hover:text-paper">Editor login</Link></li></ul></div>
          </div>
          <p className="container border-t border-paper/15 py-6 font-sans text-xs text-paper/50">© {new Date().getFullYear()} The Margin Media. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
