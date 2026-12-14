"use client";
/**
 * Article editor: title / slug / standfirst / body (Markdown-lite) with a
 * live preview tab, section + author, cover colour, featured & published flags.
 * Saves through the `savePost` server action; field errors render inline.
 */
import { useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import Link from "next/link";
import { savePost } from "../../../actions";
import { render } from "@/lib/markdown";
import type { Post } from "@/lib/db";

function Save() { const { pending } = useFormStatus(); return <button className="btn" disabled={pending}>{pending ? "Saving…" : "Save article"}</button>; }

export default function Editor({ post, cats, authors }: { post?: Post; cats: { id: number; name: string; slug: string }[]; authors: { id: number; name: string; slug: string }[] }) {
  const [state, action] = useFormState(savePost, null);
  const [body, setBody] = useState(post?.body ?? "Write your opening paragraph here.\n\n## A section heading\n\nMore text…\n\n> A memorable pull quote.");
  const [tab, setTab] = useState<"write" | "preview">("write");
  const [cover, setCover] = useState(post?.cover ?? "#E5382D");
  const err = (state as { errors?: Record<string, string> } | null)?.errors ?? {};
  const catId = cats.find((c) => c.slug === post?.category_slug)?.id, authorId = authors.find((a) => a.slug === post?.author_slug)?.id;
  return (
    <form action={action} className="grid gap-6 lg:grid-cols-[1fr_280px]">
      <input type="hidden" name="id" value={post?.id ?? 0} />
      <div className="grid gap-4 bg-white p-6">
        <div className="flex items-center justify-between"><h1 className="font-display text-3xl font-black">{post ? "Edit article" : "New article"}</h1><Link href="/admin/posts" className="text-sm text-mute hover:text-ink">← All articles</Link></div>
        <label className="grid gap-1 text-sm">Title<input name="title" defaultValue={post?.title} className="input font-display text-2xl" required />{err.title && <span className="text-red">{err.title}</span>}</label>
        <label className="grid gap-1 text-sm">URL slug <span className="text-xs text-mute">(leave empty to generate from the title)</span><input name="slug" defaultValue={post?.slug} className="input" /></label>
        <label className="grid gap-1 text-sm">Standfirst<textarea name="dek" defaultValue={post?.dek} rows={2} className="input font-serif text-base" required />{err.dek && <span className="text-red">{err.dek}</span>}</label>
        <div>
          <div className="flex gap-1 text-sm" role="tablist">{(["write", "preview"] as const).map((t) => <button type="button" key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`px-3 py-1.5 capitalize ${tab === t ? "bg-ink text-paper" : "bg-[#F3EFE6]"}`}>{t}</button>)}</div>
          <textarea name="body" value={body} onChange={(e) => setBody(e.target.value)} rows={18} className={`input mt-0 font-mono text-sm ${tab === "preview" ? "hidden" : ""}`} aria-label="Article body" />
          {tab === "preview" && <div className="article-body max-h-[480px] overflow-auto border border-rule p-5" dangerouslySetInnerHTML={{ __html: render(body) }} />}
          <p className="mt-1 text-xs text-mute">Formatting: blank line = new paragraph · ## Heading · &gt; Quote · **bold** · *italic* · [link](https://…)</p>
          {err.body && <p className="text-sm text-red">{err.body}</p>}
        </div>
      </div>
      <aside className="grid h-fit gap-4 bg-white p-6 text-sm">
        <label className="grid gap-1">Section<select name="category" defaultValue={catId ?? ""} className="input" required><option value="" disabled>Choose…</option>{cats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
        <label className="grid gap-1">Author<select name="author" defaultValue={authorId ?? ""} className="input" required><option value="" disabled>Choose…</option>{authors.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}</select></label>
        {err.meta && <p className="text-red">{err.meta}</p>}
        <label className="grid gap-1">Cover colour<div className="flex items-center gap-2"><input type="color" name="cover" value={cover} onChange={(e) => setCover(e.target.value)} className="h-10 w-14 cursor-pointer border border-rule" /><span className="font-mono">{cover}</span></div></label>
        <div className="aspect-[3/2]" style={{ background: cover }} aria-hidden />
        <label className="flex items-center gap-2"><input type="checkbox" name="featured" defaultChecked={!!post?.featured} className="h-4 w-4 accent-red" /> Featured on front page</label>
        <label className="flex items-center gap-2"><input type="checkbox" name="published" defaultChecked={post ? !!post.published : true} className="h-4 w-4 accent-red" /> Published</label>
        <Save />
      </aside>
    </form>
  );
}
