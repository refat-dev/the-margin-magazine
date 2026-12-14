/**
 * Minimal, safe Markdown → HTML for article bodies:
 * paragraphs, "## " headings (with ids), "> " pull quotes, **bold**, *italic*, [links](https://…).
 * All text is HTML-escaped first, so admin input can't inject scripts.
 */
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const inline = (s: string) => esc(s)
  .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
  .replace(/\*(.+?)\*/g, "<em>$1</em>")
  .replace(/\[(.+?)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" rel="noopener noreferrer" target="_blank">$1</a>');
export const headingId = (t: string) => t.toLowerCase().replace(/[^\w]+/g, "-").replace(/^-|-$/g, "");

export function render(md: string) {
  return md.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean).map((b) => {
    if (b.startsWith("## ")) { const t = b.slice(3); return `<h2 id="${headingId(t)}">${inline(t)}</h2>`; }
    if (b.startsWith("> ")) return `<blockquote>${inline(b.replace(/^> ?/gm, ""))}</blockquote>`;
    return `<p>${inline(b).replace(/\n/g, "<br/>")}</p>`;
  }).join("\n");
}
export const headings = (md: string) => md.split(/\n{2,}/).filter((b) => b.trim().startsWith("## ")).map((b) => { const t = b.trim().slice(3); return { id: headingId(t), text: t }; });
