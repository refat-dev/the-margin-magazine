/** Admin shell: sidebar navigation + content area. (Auth enforced in middleware.ts.) */
import Link from "next/link";
import { logout } from "../actions";
export const metadata = { title: "Editor", robots: { index: false, follow: false } };
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-sans">
      <div className="container grid gap-8 py-8 lg:grid-cols-[220px_1fr]">
        <aside className="h-fit bg-ink p-5 text-paper lg:sticky lg:top-20">
          <p className="font-display text-2xl font-black">Editor</p>
          <nav aria-label="Admin" className="mt-6 grid gap-1 text-sm">
            <Link href="/admin" className="px-2 py-2 hover:bg-white/10">Dashboard</Link>
            <Link href="/admin/posts" className="px-2 py-2 hover:bg-white/10">Articles</Link>
            <Link href="/admin/posts/new" className="px-2 py-2 hover:bg-white/10">+ New article</Link>
            <Link href="/admin/subscribers" className="px-2 py-2 hover:bg-white/10">Subscribers</Link>
            <Link href="/" className="px-2 py-2 hover:bg-white/10">View site ↗</Link>
          </nav>
          <form action={logout} className="mt-6"><button className="w-full border border-white/30 px-3 py-2 text-sm hover:bg-white hover:text-ink">Sign out</button></form>
        </aside>
        <section>{children}</section>
      </div>
    </div>
  );
}
