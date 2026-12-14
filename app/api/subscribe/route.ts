import { NextResponse } from "next/server";
import { db } from "@/lib/db";
export const dynamic = "force-dynamic";
/** POST /api/subscribe — add a newsletter subscriber (idempotent). */
export async function POST(req: Request) {
  const { email } = (await req.json().catch(() => ({}))) as { email?: string };
  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()) || email.length > 200) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 422 });
  const r = db().prepare("INSERT OR IGNORE INTO subscribers (email, created_at) VALUES (?, ?)").run(email.trim().toLowerCase(), new Date().toISOString());
  return NextResponse.json({ message: r.changes ? "You're subscribed. See you on Sunday!" : "You're already on the list — thank you!" }, { status: r.changes ? 201 : 200 });
}
