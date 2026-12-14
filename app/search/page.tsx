/** Full-text search across published articles (filtered client-side from ?q=). */
import type { Metadata } from "next";
import Masthead from "@/components/Masthead";
import Browse from "@/components/Browse";
import { listPosts } from "@/lib/db";
export const metadata: Metadata = { title: "Search", robots: { index: false } };
export default function Search() {
  const { rows } = listPosts({ per: 500 });
  return (<><Masthead compact /><main className="container mt-10 max-w-4xl">
    <h1 className="font-display text-5xl font-black">Search</h1>
    <Browse posts={rows} mode="search" base="/search" />
  </main></>);
}
