/** All articles — keyword + section filter and pagination run client-side (see components/Browse). */
import type { Metadata } from "next";
import Masthead from "@/components/Masthead";
import Browse from "@/components/Browse";
import { categories, listPosts } from "@/lib/db";
export const metadata: Metadata = { title: "All articles" };
export default function Blog() {
  const { rows } = listPosts({ per: 500 });
  return (
    <>
      <Masthead compact />
      <main className="container mt-10 max-w-5xl">
        <h1 className="font-display text-5xl font-black">All articles</h1>
        <Browse posts={rows} mode="blog" base="/blog" categories={categories().map(({ slug, name, count }) => ({ slug, name, count }))} />
      </main>
    </>
  );
}
