/** GET /api/admin/subscribers.csv — CSV export (requires an editor session). */
import { cookies } from "next/headers";
import { COOKIE, verifySession } from "@/lib/auth";
import { db } from "@/lib/db";
export const dynamic = "force-dynamic";
export async function GET() {
  if (!(await verifySession(cookies().get(COOKIE)?.value))) return new Response("Unauthorized", { status: 401 });
  const rows = db().prepare("SELECT email, created_at FROM subscribers ORDER BY id").all() as { email: string; created_at: string }[];
  const csv = ["email,subscribed_at", ...rows.map((r) => `"${r.email.replace(/"/g, '""')}",${r.created_at}`)].join("\n");
  return new Response(csv, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": "attachment; filename=subscribers.csv" } });
}
