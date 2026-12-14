import type { Metadata } from "next";
import Link from "next/link";
import Masthead from "@/components/Masthead";
import ContactForm from "./ContactForm";
import { authors } from "@/lib/db";
export const metadata: Metadata = { title: "About & contact", description: "Who we are, how we work, and how to reach the newsroom." };
export default function About() {
  return (<><Masthead compact /><main className="container mt-12 max-w-5xl">
    <p className="kicker">About</p><h1 className="font-display text-5xl font-black md:text-6xl">Journalism with room to breathe.</h1>
    <div className="mt-8 grid gap-10 font-serif text-lg leading-relaxed md:grid-cols-2"><p>The Margin was founded in 2021 by a small group of reporters who wanted to write fewer, better stories. We publish two or three pieces a week — reported, edited and fact-checked with care.</p><p>We are funded entirely by readers. No ads, no trackers, no sponsored content. If a story changes your mind, we've done our job.</p></div>
    <h2 className="rule mt-16 pt-6 font-display text-3xl font-black">The team</h2>
    <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{authors().map((a) => (
      <Link key={a.slug} href={`/author/${a.slug}`} className="group"><span className="grid aspect-square place-items-center font-display text-5xl font-black text-white transition-transform duration-500 group-hover:-rotate-2" style={{ background: a.color }}>{a.name.split(" ").map((x) => x[0]).join("")}</span>
        <p className="mt-3 font-display text-xl font-bold group-hover:text-red">{a.name}</p><p className="font-sans text-sm text-mute">{a.role}</p></Link>))}</div>
    <h2 className="rule mt-16 pt-6 font-display text-3xl font-black" id="contact">Contact the newsroom</h2>
    <div className="mt-8 grid gap-10 md:grid-cols-[1fr_1.4fr]"><p className="font-serif text-lg text-mute">Tips, corrections or pitches — we read everything. For sensitive tips, mention it and we'll reply with a secure channel.</p><ContactForm /></div>
  </main></>);
}
