import type { MetadataRoute } from "next";
import { categories, listPosts } from "@/lib/db";
export const dynamic = "force-dynamic";
export default function sitemap(): MetadataRoute.Sitemap {
  const b = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3010";
  return [{ url: b }, { url: `${b}/blog` }, { url: `${b}/about` }, { url: `${b}/newsletter` }, ...categories().map((c) => ({ url: `${b}/category/${c.slug}` })), ...listPosts({ per: 1000 }).rows.map((p) => ({ url: `${b}/article/${p.slug}`, lastModified: p.updated_at }))];
}
