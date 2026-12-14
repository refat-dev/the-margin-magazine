import Link from "next/link";
/** Simple numbered pagination that preserves the existing query string. */
export default function Pager({ page, pages, base, query = {} }: { page: number; pages: number; base: string; query?: Record<string, string | undefined> }) {
  if (pages <= 1) return null;
  const href = (n: number) => { const q = new URLSearchParams(Object.entries({ ...query, page: String(n) }).filter(([, v]) => v) as [string, string][]); return `${base}?${q}`; };
  return (
    <nav aria-label="Pagination" className="mt-12 flex items-center justify-center gap-2 font-sans text-sm">
      {page > 1 && <Link href={href(page - 1)} className="btn-ghost px-3 py-2">← Newer</Link>}
      {Array.from({ length: pages }, (_, i) => i + 1).map((n) => <Link key={n} href={href(n)} aria-current={n === page ? "page" : undefined} className={`grid h-10 w-10 place-items-center border ${n === page ? "border-ink bg-ink text-paper" : "border-rule hover:border-ink"}`}>{n}</Link>)}
      {page < pages && <Link href={href(page + 1)} className="btn-ghost px-3 py-2">Older →</Link>}
    </nav>
  );
}
