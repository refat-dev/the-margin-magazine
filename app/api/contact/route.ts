import { NextResponse } from "next/server";
import { db } from "@/lib/db";
export const dynamic = "force-dynamic";
/** POST /api/contact — newsroom messages (honeypot, validation). */
export async function POST(req: Request) {
  const b = (await req.json().catch(() => ({}))) as Record<string, string>;
  if (b.website) return NextResponse.json({ message: "Thanks!" });
  const name = (b.name ?? "").trim(), email = (b.email ?? "").trim(), body = (b.body ?? "").trim();
  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || body.length < 10 || body.length > 5000) return NextResponse.json({ error: "Please add your name, a valid email and a message (10+ characters)." }, { status: 422 });
  db().prepare("INSERT INTO messages (name, email, body, created_at) VALUES (?,?,?,?)").run(name, email, body, new Date().toISOString());
  return NextResponse.json({ message: "Thanks — the newsroom will get back to you." }, { status: 201 });
}
