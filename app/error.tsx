"use client";
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return <main className="container grid min-h-[60vh] place-items-center text-center"><div><h1 className="font-display text-5xl font-black">Something went wrong.</h1><button onClick={reset} className="btn mt-6">Try again</button></div></main>;
}
