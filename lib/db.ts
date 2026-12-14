/**
 * Database layer — SQLite via Node's built-in `node:sqlite` (Node ≥ 22.13).
 * -------------------------------------------------------------
 * No native add-ons or external services: the DB file is created and
 * seeded with sample content on first use. All queries use prepared
 * statements (SQL-injection safe). Swap this module for Postgres
 * (e.g. Prisma/Drizzle) without touching the pages.
 */
import path from "path";
import fs from "fs";
import { seed } from "./seed";

// Load the built-in module at runtime so the bundler doesn't try to resolve it.
type SQLite = { DatabaseSync: new (file: string) => DB };
export interface Stmt { all(...p: unknown[]): any[]; get(...p: unknown[]): any; run(...p: unknown[]): { changes: number; lastInsertRowid: number | bigint } }
export interface DB { exec(sql: string): void; prepare(sql: string): Stmt }

declare global { var __marginDb: DB | undefined }

export function db(): DB {
  if (global.__marginDb) return global.__marginDb;
  const { DatabaseSync } = (process as unknown as { getBuiltinModule(n: string): SQLite }).getBuiltinModule("node:sqlite");
  const file = path.resolve(process.env.DATABASE_FILE || "./data/margin.db");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const conn = new DatabaseSync(file);
  conn.exec(`
    PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS authors (id INTEGER PRIMARY KEY, slug TEXT UNIQUE NOT NULL, name TEXT NOT NULL, role TEXT, bio TEXT, color TEXT);
    CREATE TABLE IF NOT EXISTS categories (id INTEGER PRIMARY KEY, slug TEXT UNIQUE NOT NULL, name TEXT NOT NULL, blurb TEXT);
    CREATE TABLE IF NOT EXISTS posts (
      id INTEGER PRIMARY KEY, slug TEXT UNIQUE NOT NULL, title TEXT NOT NULL, dek TEXT NOT NULL, body TEXT NOT NULL,
      cover TEXT NOT NULL DEFAULT '#E5382D', category_id INTEGER NOT NULL REFERENCES categories(id), author_id INTEGER NOT NULL REFERENCES authors(id),
      featured INTEGER NOT NULL DEFAULT 0, published INTEGER NOT NULL DEFAULT 1, published_at TEXT NOT NULL, updated_at TEXT NOT NULL, views INTEGER NOT NULL DEFAULT 0);
    CREATE TABLE IF NOT EXISTS subscribers (id INTEGER PRIMARY KEY, email TEXT UNIQUE NOT NULL, created_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS messages (id INTEGER PRIMARY KEY, name TEXT, email TEXT, body TEXT, created_at TEXT NOT NULL);
    CREATE INDEX IF NOT EXISTS idx_posts_pub ON posts(published, published_at DESC);
  `);
  if (!conn.prepare("SELECT COUNT(*) AS n FROM posts").get().n) seed(conn);
  // node:sqlite returns null-prototype rows; convert to plain objects so they
  // can be passed from Server Components to Client Components safely.
  const plain = (r: unknown) => (r && typeof r === "object" ? { ...(r as object) } : r);
  const wrapped: DB = {
    exec: (sql) => conn.exec(sql),
    prepare: (sql) => {
      const st = conn.prepare(sql);
      return { all: (...p) => st.all(...p).map(plain), get: (...p) => plain(st.get(...p)), run: (...p) => st.run(...p) };
    },
  };
  global.__marginDb = wrapped;
  return wrapped;
}

/* ---------------- read models ---------------- */
export interface Post {
  id: number; slug: string; title: string; dek: string; body: string; cover: string; featured: number; published: number;
  published_at: string; updated_at: string; views: number;
  category: string; category_slug: string; author: string; author_slug: string; author_color: string;
}
const SELECT = `SELECT p.*, c.name AS category, c.slug AS category_slug, a.name AS author, a.slug AS author_slug, a.color AS author_color
  FROM posts p JOIN categories c ON c.id = p.category_id JOIN authors a ON a.id = p.author_id`;

export const readMins = (body: string) => Math.max(2, Math.round(body.split(/\s+/).length / 220));

export function listPosts(opts: { category?: string; author?: string; q?: string; page?: number; per?: number; includeDrafts?: boolean } = {}) {
  const where: string[] = [], params: unknown[] = [];
  if (!opts.includeDrafts) where.push("p.published = 1");
  if (opts.category) { where.push("c.slug = ?"); params.push(opts.category); }
  if (opts.author) { where.push("a.slug = ?"); params.push(opts.author); }
  if (opts.q) { where.push("(p.title LIKE ? OR p.dek LIKE ? OR p.body LIKE ?)"); const like = `%${opts.q}%`; params.push(like, like, like); }
  const w = where.length ? `WHERE ${where.join(" AND ")}` : "";
  const per = opts.per ?? 9, page = Math.max(1, opts.page ?? 1);
  const total = db().prepare(`SELECT COUNT(*) AS n FROM posts p JOIN categories c ON c.id = p.category_id JOIN authors a ON a.id = p.author_id ${w}`).get(...params).n as number;
  const rows = db().prepare(`${SELECT} ${w} ORDER BY p.published_at DESC LIMIT ? OFFSET ?`).all(...params, per, (page - 1) * per) as Post[];
  return { rows, total, pages: Math.max(1, Math.ceil(total / per)), page };
}
export const getPost = (slug: string) => db().prepare(`${SELECT} WHERE p.slug = ?`).get(slug) as Post | undefined;
export const getPostById = (id: number) => db().prepare(`${SELECT} WHERE p.id = ?`).get(id) as Post | undefined;
export const featuredPosts = () => db().prepare(`${SELECT} WHERE p.published = 1 AND p.featured = 1 ORDER BY p.published_at DESC LIMIT 3`).all() as Post[];
export const popularPosts = (n = 5) => db().prepare(`${SELECT} WHERE p.published = 1 ORDER BY p.views DESC LIMIT ?`).all(n) as Post[];
export const relatedPosts = (p: Post, n = 3) => db().prepare(`${SELECT} WHERE p.published = 1 AND p.id != ? ORDER BY (c.slug = ?) DESC, p.published_at DESC LIMIT ?`).all(p.id, p.category_slug, n) as Post[];
export const categories = () => db().prepare("SELECT c.*, (SELECT COUNT(*) FROM posts p WHERE p.category_id = c.id AND p.published = 1) AS count FROM categories c ORDER BY c.name").all() as { id: number; slug: string; name: string; blurb: string; count: number }[];
export const getCategory = (slug: string) => db().prepare("SELECT * FROM categories WHERE slug = ?").get(slug) as { id: number; slug: string; name: string; blurb: string } | undefined;
export const authors = () => db().prepare("SELECT * FROM authors ORDER BY name").all() as { id: number; slug: string; name: string; role: string; bio: string; color: string }[];
export const getAuthor = (slug: string) => db().prepare("SELECT * FROM authors WHERE slug = ?").get(slug) as { id: number; slug: string; name: string; role: string; bio: string; color: string } | undefined;
export const addView = (id: number) => db().prepare("UPDATE posts SET views = views + 1 WHERE id = ?").run(id);

export const slugify = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_-]+/g, "-").slice(0, 80);
export const fmtDate = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
