"use client";
/** Reading-progress bar + share/copy buttons for article pages. */
import { useEffect, useState } from "react";
export function Progress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => { const el = document.querySelector(".article-body") as HTMLElement | null; if (!el) return; const r = el.getBoundingClientRect(); setP(Math.min(1, Math.max(0, -r.top / (r.height - innerHeight * 0.5)))); };
    on(); addEventListener("scroll", on, { passive: true }); return () => removeEventListener("scroll", on);
  }, []);
  return <div aria-hidden className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-red" style={{ transform: `scaleX(${p})` }} />;
}
export function Share({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  const url = typeof window !== "undefined" ? location.href : "";
  const copy = async () => { try { await navigator.clipboard.writeText(location.href); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* ignore */ } };
  return (
    <div className="flex flex-wrap gap-2 font-sans text-xs">
      <button onClick={copy} className="btn-ghost px-3 py-2">{copied ? "Link copied ✓" : "Copy link"}</button>
      <a className="btn-ghost px-3 py-2" target="_blank" rel="noreferrer" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`}>Share on X</a>
      <a className="btn-ghost px-3 py-2" target="_blank" rel="noreferrer" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}>LinkedIn</a>
    </div>
  );
}
