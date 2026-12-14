"use client";
/** Editor sign-in (server action + useFormState for inline errors). */
import { useFormState, useFormStatus } from "react-dom";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { login } from "../actions";

function Submit() { const { pending } = useFormStatus(); return <button className="btn w-full" disabled={pending}>{pending ? "Signing in…" : "Sign in"}</button>; }
function Form() {
  const [state, action] = useFormState(login, null);
  const next = useSearchParams().get("next") ?? "/admin";
  return (
    <form action={action} className="grid gap-4">
      <input type="hidden" name="next" value={next} />
      <label className="grid gap-1 text-sm">Email<input name="email" type="email" required className="input" autoComplete="username" /></label>
      <label className="grid gap-1 text-sm">Password<input name="password" type="password" required className="input" autoComplete="current-password" /></label>
      {state?.error && <p role="alert" className="text-sm text-red">{state.error}</p>}
      <Submit />
    </form>
  );
}
export default function Login() {
  return (
    <div className="mx-auto mt-10 max-w-sm bg-white p-8 shadow-sm">
      <p className="kicker">The Margin</p><h1 className="mb-6 mt-1 font-display text-3xl font-black">Editor sign-in</h1>
      <Suspense><Form /></Suspense>
      <p className="mt-6 text-xs text-mute">Credentials are set with ADMIN_EMAIL / ADMIN_PASSWORD (see .env.example).</p>
    </div>
  );
}
