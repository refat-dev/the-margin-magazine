/** Pure formatting helpers (no database import) — safe for client components. */
export const fmtDate = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export const readMins = (body: string) => Math.max(2, Math.round(body.split(/\s+/).length / 220));
