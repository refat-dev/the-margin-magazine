import Link from "next/link";
export default function NotFound() {
  return <main className="container grid min-h-[60vh] place-items-center text-center"><div><p className="kicker">404 · Page not found</p><h1 className="mt-3 font-display text-6xl font-black">Stop the presses.</h1><p className="mt-3 font-serif text-xl text-mute">This story doesn't exist — or it was unpublished.</p><div className="mt-8 flex justify-center gap-3"><Link href="/" className="btn">Front page</Link><Link href="/search" className="btn-ghost">Search</Link></div></div></main>;
}
