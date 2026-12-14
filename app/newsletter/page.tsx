import type { Metadata } from "next";
import Masthead from "@/components/Masthead";
import NewsletterForm from "@/components/NewsletterForm";
export const metadata: Metadata = { title: "Newsletter", description: "Subscribe to The Sunday Margin — one thoughtful email a week." };
export default function Newsletter() {
  return (<><Masthead compact /><main className="container mt-16 max-w-2xl text-center">
    <p className="kicker">Free newsletter</p><h1 className="mt-3 font-display text-5xl font-black md:text-6xl">The Sunday Margin</h1>
    <p className="mt-5 font-serif text-xl text-mute">Every Sunday morning: our three best stories, one long read from elsewhere, and a short note from the editor. No spam. Unsubscribe any time.</p>
    <div className="mx-auto mt-10 max-w-md text-left"><NewsletterForm /></div>
    <ul className="mx-auto mt-10 grid max-w-lg gap-3 text-left font-sans text-sm">{["Read by 48,000 curious people", "Takes eight minutes to read", "Written by humans, not algorithms"].map((x) => <li key={x} className="border-b border-rule pb-3">✓ {x}</li>)}</ul>
  </main></>);
}
