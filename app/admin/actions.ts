"use server";
/**
 * Admin server actions (CMS). Every action re-verifies the session
 * cookie — middleware protects the pages, this protects the mutations.
 */
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { COOKIE, checkCredentials, createSession, verifySession } from "@/lib/auth";
import { db, slugify } from "@/lib/db";

async function guard() { if (!(await verifySession(cookies().get(COOKIE)?.value))) redirect("/admin/login"); }

export async function login(_: unknown, form: FormData) {
  const email = String(form.get("email") ?? ""), password = String(form.get("password") ?? "");
  await new Promise((r) => setTimeout(r, 400)); // slow down brute force a little
  if (!checkCredentials(email, password)) return { error: "Incorrect email or password." };
  cookies().set(COOKIE, await createSession(), { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 7 * 86400 });
  const next = String(form.get("next") || "/admin");
  redirect(next.startsWith("/admin") ? next : "/admin");
}

export async function logout() { cookies().delete(COOKIE); redirect("/admin/login"); }

export async function savePost(_: unknown, form: FormData) {
  await guard();
  const id = Number(form.get("id") || 0);
  const title = String(form.get("title") ?? "").trim(), dek = String(form.get("dek") ?? "").trim(), body = String(form.get("body") ?? "").trim();
  const category = Number(form.get("category")), author = Number(form.get("author"));
  const cover = /^#[0-9a-f]{6}$/i.test(String(form.get("cover"))) ? String(form.get("cover")) : "#E5382D";
  const featured = form.get("featured") ? 1 : 0, published = form.get("published") ? 1 : 0;
  const errors: Record<string, string> = {};
  if (title.length < 5) errors.title = "Title needs at least 5 characters.";
  if (dek.length < 10) errors.dek = "Standfirst needs at least 10 characters.";
  if (body.length < 50) errors.body = "Body needs at least 50 characters.";
  if (!category || !author) errors.meta = "Choose a section and an author.";
  if (Object.keys(errors).length) return { errors };
  let slug = slugify(String(form.get("slug") || title)) || `post-${Date.now()}`;
  const clash = db().prepare("SELECT id FROM posts WHERE slug = ? AND id != ?").get(slug, id);
  if (clash) slug = `${slug}-${Date.now().toString(36).slice(-4)}`;
  const now = new Date().toISOString();
  if (id) {
    db().prepare("UPDATE posts SET title=?, slug=?, dek=?, body=?, cover=?, category_id=?, author_id=?, featured=?, published=?, updated_at=? WHERE id=?").run(title, slug, dek, body, cover, category, author, featured, published, now, id);
  } else {
    db().prepare("INSERT INTO posts (title, slug, dek, body, cover, category_id, author_id, featured, published, published_at, updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)").run(title, slug, dek, body, cover, category, author, featured, published, now, now);
  }
  revalidatePath("/", "layout");
  redirect(`/admin/posts?saved=${encodeURIComponent(title)}`);
}

export async function deletePost(form: FormData) {
  await guard();
  db().prepare("DELETE FROM posts WHERE id = ?").run(Number(form.get("id")));
  revalidatePath("/", "layout"); redirect("/admin/posts?deleted=1");
}

export async function togglePublish(form: FormData) {
  await guard();
  db().prepare("UPDATE posts SET published = 1 - published, updated_at = ? WHERE id = ?").run(new Date().toISOString(), Number(form.get("id")));
  revalidatePath("/", "layout"); redirect("/admin/posts");
}

export async function deleteSubscriber(form: FormData) {
  await guard();
  db().prepare("DELETE FROM subscribers WHERE id = ?").run(Number(form.get("id")));
  redirect("/admin/subscribers");
}
