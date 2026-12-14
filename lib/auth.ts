/**
 * Admin session: HMAC-SHA256 signed cookie using Web Crypto, so the
 * same code runs in Edge middleware and Node route handlers.
 * Cookie value: "<expiryMs>.<base64url signature>"
 */
export const COOKIE = "margin_admin";
const secret = () => process.env.SESSION_SECRET || "dev-only-secret-change-me";
const enc = new TextEncoder();
const b64 = (buf: ArrayBuffer) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

async function hmac(data: string) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret()), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64(await crypto.subtle.sign("HMAC", key, enc.encode(data)));
}
export async function createSession(days = 7) {
  const exp = String(Date.now() + days * 864e5);
  return `${exp}.${await hmac(exp)}`;
}
export async function verifySession(value?: string) {
  if (!value) return false;
  const [exp, sig] = value.split(".");
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const expected = await hmac(exp);
  // constant-time compare
  if (expected.length !== sig.length) return false;
  let diff = 0; for (let i = 0; i < sig.length; i++) diff |= expected.charCodeAt(i) ^ sig.charCodeAt(i);
  return diff === 0;
}
export const checkCredentials = (email: string, password: string) =>
  email.trim().toLowerCase() === (process.env.ADMIN_EMAIL || "editor@themargin.news").toLowerCase() && password === (process.env.ADMIN_PASSWORD || "change-me-please");
