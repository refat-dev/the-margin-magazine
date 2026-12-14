/** Author avatar: Unsplash portrait when available, otherwise initials on the author's colour. */
import { authorPhotos, photoUrl } from "@/lib/images";

type A = { slug: string; name: string; color: string };
export default function Avatar({ a, className = "", px = 200, priority = false }: { a: A; className?: string; px?: number; priority?: boolean }) {
  const photo = authorPhotos[a.slug];
  return (
    <span className={`relative grid shrink-0 place-items-center overflow-hidden font-display font-black text-white ${className}`} style={{ background: a.color }}>
      {photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={photoUrl(photo, px, px)} srcSet={`${photoUrl(photo, px, px)} 1x, ${photoUrl(photo, px * 2, px * 2)} 2x`} alt={photo.alt} loading={priority ? "eager" : "lazy"} decoding="async" className="absolute inset-0 h-full w-full object-cover" />
      ) : a.name.split(" ").map((x) => x[0]).join("")}
    </span>
  );
}
