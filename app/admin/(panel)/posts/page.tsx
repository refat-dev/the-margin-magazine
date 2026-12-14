/** Articles table: status, publish toggle, edit and delete (with confirm). */
import Link from "next/link";
import { fmtDate, listPosts } from "@/lib/db";
import { deletePost, togglePublish } from "../../actions";
import ConfirmButton from "./ConfirmButton";
export const dynamic = "force-dynamic";
export default function Posts({ searchParams }: { searchParams: { saved?: string; deleted?: string; q?: string } }) {
  const { rows } = listPosts({ includeDrafts: true, per: 500, q: searchParams.q });
  return (
    <div className="bg-white p-6">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-4"><h1 className="font-display text-3xl font-black">Articles</h1>
        <form className="flex gap-2"><input name="q" defaultValue={searchParams.q} placeholder="Filter…" className="input w-48" /><button className="btn-ghost px-3 py-2">Filter</button></form>
        <Link href="/admin/posts/new" className="btn">+ New article</Link></div>
      {searchParams.saved && <p role="status" className="mb-4 bg-[#E6F2EC] p-3 text-sm text-[#1D5C42]">Saved “{searchParams.saved}”.</p>}
      {searchParams.deleted && <p role="status" className="mb-4 bg-[#FBE9E7] p-3 text-sm text-red-dark">Article deleted.</p>}
      <div className="overflow-x-auto"><table className="w-full min-w-[720px] text-left text-sm">
        <thead className="border-b border-ink text-xs uppercase tracking-wider text-mute"><tr><th className="py-2">Title</th><th>Section</th><th>Author</th><th>Date</th><th>Views</th><th>Status</th><th className="text-right">Actions</th></tr></thead>
        <tbody>{rows.map((p) => (
          <tr key={p.id} className="border-b border-rule align-top">
            <td className="max-w-xs py-3"><Link href={`/admin/posts/${p.id}`} className="font-semibold hover:text-red">{p.title}</Link>{p.featured ? <span className="ml-2 bg-red px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">Featured</span> : null}</td>
            <td className="py-3">{p.category}</td><td className="py-3">{p.author}</td><td className="py-3">{fmtDate(p.published_at)}</td><td className="py-3">{p.views}</td>
            <td className="py-3"><form action={togglePublish}><input type="hidden" name="id" value={p.id} /><button className={`px-2 py-1 text-xs font-semibold ${p.published ? "bg-[#E6F2EC] text-[#1D5C42]" : "bg-[#F3EFE6] text-mute"}`} title="Toggle publish">{p.published ? "Published" : "Draft"}</button></form></td>
            <td className="py-3 text-right"><div className="flex justify-end gap-2">
              {p.published ? <Link href={`/article/${p.slug}`} className="btn-ghost px-2 py-1 text-xs" target="_blank">View</Link> : null}
              <Link href={`/admin/posts/${p.id}`} className="btn-ghost px-2 py-1 text-xs">Edit</Link>
              <form action={deletePost}><input type="hidden" name="id" value={p.id} /><ConfirmButton message={`Delete “${p.title}”? This cannot be undone.`} /></form>
            </div></td>
          </tr>))}</tbody></table></div>
      {!rows.length && <p className="py-10 text-center text-mute">No articles found.</p>}
    </div>
  );
}
