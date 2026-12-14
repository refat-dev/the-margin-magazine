"use client";
import { useState } from "react";
/** Newsroom contact form → POST /api/contact (stored in SQLite, visible in the admin dashboard). */
export default function ContactForm() {
  const [state, setState] = useState<"idle" | "loading" | "ok" | "err">("idle"); const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const f = e.currentTarget; if (!f.checkValidity()) { f.reportValidity(); return; }
    setState("loading");
    try { const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(f))) }); const j = await r.json(); if (!r.ok) throw new Error(j.error); setState("ok"); setMsg(j.message); f.reset(); }
    catch (err) { setState("err"); setMsg((err as Error).message); }
  }
  return (
    <form onSubmit={submit} noValidate className="grid gap-4 font-sans text-sm">
      <div className="grid gap-4 sm:grid-cols-2"><label className="grid gap-1">Name<input name="name" required minLength={2} className="input" autoComplete="name" /></label><label className="grid gap-1">Email<input name="email" type="email" required className="input" autoComplete="email" /></label></div>
      <label className="grid gap-1">Message<textarea name="body" required minLength={10} rows={5} className="input" /></label>
      <input name="website" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />
      <div className="flex items-center gap-4"><button disabled={state === "loading"} className="btn">{state === "loading" ? "Sending…" : "Send"}</button><p role="status" className={state === "err" ? "text-red" : "text-[#2E7D5B]"}>{msg}</p></div>
    </form>
  );
}
