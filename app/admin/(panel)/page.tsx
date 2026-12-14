/** Dashboard: KPIs, most-viewed articles, recent subscribers and newsroom messages. */
import Link from "next/link";
import { db, fmtDate, popularPosts } from "@/lib/db";
export const dynamic = "force-dynamic";
export default function Dashboard() {
  const d = db();
  const n = (sql: string) => d.prepare(sql).get().n as number;
  const stats = [["Published", n("SELECT COUNT(*) n FROM posts WHERE published = 1")], ["Drafts", n("SELECT COUNT(*) n FROM posts WHERE published = 0")], ["Subscribers", n("SELECT COUNT(*) n FROM subscribers")], ["Total views", n("SELECT COALESCE(SUM(views),0) n FROM posts")]];
  const messages = d.prepare("SELECT * FROM messages ORDER BY id DESC LIMIT 6").all() as { id: number; name: string; email: string; body: string; created_at: string }[];
  const subs = d.prepare("SELECT * FROM subscribers ORDER BY id DESC LIMIT 6").all() as { id: number; email: string; created_at: string }[];
  return (
    <div className="grid gap-6">
      <div className="flex items-end justify-between"><h1 className="font-display text-4xl font-black">Dashboard</h1><Link href="/admin/posts/new" className="btn">+ New article</Link></div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">{stats.map(([l, v]) => <div key={l} className="bg-white p-5"><p className="text-xs uppercase tracking-wider text-mute">{l}</p><p className="mt-1 font-display text-4xl font-black">{Number(v).toLocaleString()}</p></div>)}</div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="bg-white p-5"><h2 className="mb-3 font-display text-xl font-bold">Most viewed</h2><ol className="text-sm">{popularPosts(6).map((p, i) => <li key={p.id} className="flex justify-between gap-4 border-b border-rule py-2"><Link href={`/admin/posts/${p.id}`} className="hover:text-red">{i + 1}. {p.title}</Link><span className="shrink-0 text-mute">{p.views.toLocaleString()}</span></li>)}</ol></div>
        <div className="bg-white p-5"><h2 className="mb-3 font-display text-xl font-bold">Newest subscribers</h2>{subs.length ? <ul className="text-sm">{subs.map((s) => <li key={s.id} className="flex justify-between border-b border-rule py-2"><span>{s.email}</span><span className="text-mute">{fmtDate(s.created_at)}</span></li>)}</ul> : <p className="text-sm text-mute">No subscribers yet.</p>}<Link href="/admin/subscribers" className="mt-3 inline-block text-sm text-red">All subscribers →</Link></div>
      </div>
      <div className="bg-white p-5"><h2 className="mb-3 font-display text-xl font-bold">Newsroom messages</h2>{messages.length ? <ul className="divide-y divide-rule text-sm">{messages.map((m) => <li key={m.id} className="py-3"><p><b>{m.name}</b> <a className="text-red" href={`mailto:${m.email}`}>{m.email}</a> <span className="text-mute">· {fmtDate(m.created_at)}</span></p><p className="mt-1 text-mute">{m.body}</p></li>)}</ul> : <p className="text-sm text-mute">No messages yet.</p>}</div>
    </div>
  );
}
