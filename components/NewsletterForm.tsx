"use client";
/** Newsletter subscribe → POST /api/subscribe (stored in SQLite, duplicate-safe). */
import { useState } from "react";
export default function NewsletterForm({ dark = false }: { dark?: boolean }) {
  const [state, setState] = useState<"idle" | "loading" | "ok" | "err">("idle"); const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState("loading");
    try {
      const res = await fetch("/api/subscribe", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: new FormData(e.currentTarget).get("email") }) });
      const j = await res.json(); if (!res.ok) throw new Error(j.error); setState("ok"); setMsg(j.message); (e.target as HTMLFormElement).reset();
    } catch (err) { setState("err"); setMsg((err as Error).message); }
  }
  return (
    <form onSubmit={submit} className="w-full" noValidate>
      <div className={`flex border ${dark ? "border-paper" : "border-ink"}`}>
        <label htmlFor={`nl-${dark}`} className="sr-only">Email address</label>
        <input id={`nl-${dark}`} name="email" type="email" required placeholder="you@example.com" className={`min-w-0 flex-1 bg-transparent px-4 py-3 font-sans outline-none ${dark ? "text-paper placeholder:text-paper/50" : ""}`} />
        <button disabled={state === "loading"} className="bg-red px-5 font-sans text-sm font-semibold text-white transition hover:bg-red-dark disabled:opacity-60">{state === "loading" ? "…" : "Subscribe"}</button>
      </div>
      <p role="status" className={`mt-2 min-h-5 font-sans text-sm ${state === "err" ? "text-red" : dark ? "text-paper/80" : "text-[#2E7D5B]"}`}>{msg}</p>
    </form>
  );
}
