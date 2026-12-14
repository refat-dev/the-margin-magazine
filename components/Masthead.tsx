"use client";
/**
 * Newspaper masthead. On first load the title letters drop in one by one
 * (GSAP), the rules draw outward, and today's date + edition appear.
 */
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Masthead({ compact = false }: { compact?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (compact || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".mh-letter", { yPercent: 110, opacity: 0, duration: 0.9, stagger: 0.04, ease: "expo.out" });
      gsap.from(".mh-rule", { scaleX: 0, duration: 1.2, ease: "expo.inOut", stagger: 0.1 });
    }, ref);
    return () => ctx.revert();
  }, [compact]);
  // Today's date is filled in on the client so static builds never show the build date.
  const [date, setDate] = useState("");
  useEffect(() => setDate(new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })), []);
  return (
    <div ref={ref} className="container pt-6 text-center">
      <div className="flex items-center justify-between font-sans text-[11px] uppercase tracking-widest text-mute">
        <span className="min-w-[1px]">{date}</span><span className="hidden sm:inline">Independent · Reader-funded · Ad-free</span><span>Est. 2021</span>
      </div>
      <div className="mh-rule mt-3 h-px origin-center bg-ink" />
      <Link href="/" aria-label="The Margin — home" className="block overflow-hidden py-3">
        <h1 className={`font-display font-black leading-none tracking-tight ${compact ? "text-4xl" : "text-[13vw] md:text-[8.5rem]"}`} aria-label="The Margin">
          {"The Margin".split("").map((c, i) => <span key={i} className="mh-letter inline-block" aria-hidden>{c === " " ? " " : c}</span>)}
        </h1>
      </Link>
      <div className="mh-rule h-[3px] origin-center bg-ink" /><div className="mh-rule mt-[2px] h-px origin-center bg-ink" />
    </div>
  );
}
