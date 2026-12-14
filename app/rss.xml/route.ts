import { listPosts } from "@/lib/db";
export const dynamic = "force-dynamic";
/** RSS 2.0 feed of the 20 latest published articles. */
export function GET() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3010";
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const items = listPosts({ per: 20 }).rows.map((p) => `<item><title>${esc(p.title)}</title><link>${base}/article/${p.slug}</link><guid>${base}/article/${p.slug}</guid><pubDate>${new Date(p.published_at).toUTCString()}</pubDate><description>${esc(p.dek)}</description><category>${esc(p.category)}</category></item>`).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>The Margin</title><link>${base}</link><description>Independent journalism.</description>${items}</channel></rss>`, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
