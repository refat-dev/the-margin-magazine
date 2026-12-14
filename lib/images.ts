/**
 * Photography — free images from Unsplash (https://unsplash.com/license),
 * served by the Unsplash CDN. `by` = photographer's Unsplash username
 * (credited in the README). Articles created later in the CMS without a
 * photo fall back to the generated colour cover.
 */
export type Photo = { id: string; alt: string; by: string };
const p = (id: string, alt: string, by: string): Photo => ({ id, alt, by });

/** Sized, auto-format (WebP/AVIF) CDN URL. */
export function photoUrl(img: Photo, w: number, h?: number) {
  return `https://images.unsplash.com/photo-${img.id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}&q=75`;
}

/** Cover photos for the seeded articles, keyed by article slug. */
export const coverPhotos: Record<string, Photo> = {
  "the-quiet-return-of-the-neighbourhood-library": p("1758885698366-47d44c6ec6ba", "Library seating area with bookshelves and tables", "pecko"),
  "why-your-next-phone-might-last-ten-years": p("1639776738932-956082f0b704", "Technician in gloves repairing a smartphone", "vi_kalinka"),
  "the-ocean-is-louder-than-it-used-to-be": p("1698551007683-7226dc6f4e85", "Humpback whale swimming beneath the surface", "otsapp"),
  "the-four-day-week-two-years-later": p("1542081403278-ba5973c25c7a", "Empty office on a quiet day", "razlanisme"),
  "in-praise-of-the-slow-novel": p("1581832097375-e95cc1fcb3d9", "Woman reading a book on a sofa", "priscilladupreez"),
  "how-seoul-fixed-its-traffic-by-removing-a-motorway": p("1687779176476-55920ac3f400", "People walking beside a city river among towers", "mirrors_are_more_fun"),
  "what-ai-cant-do-in-a-newsroom": p("1586339949916-3e9457bef6d3", "Vintage typewriter on a wooden desk", "markuswinkler"),
  "the-surprising-science-of-boredom": p("1520350094754-f0fdcac35c1c", "Woman gazing out of a window through the blinds", "joshrh19"),
  "managing-people-youve-never-met": p("1760346546839-aced24accdff", "Woman on a video call with her team", "bluestonex_apphaus"),
  "cinemas-new-golden-age-is-happening-on-small-screens": p("1533247126815-e24374cdcc21", "Film camera on a tripod", "sharegrid"),
};

/** Author portraits, keyed by author slug. */
export const authorPhotos: Record<string, Photo> = {
  "maya-chen": p("1581065178047-8ee15951ede6", "Portrait of Maya Chen", "palmariannika"),
  "idris-bello": p("1566492031773-4f4e44671857", "Portrait of Idris Bello", "leilaniangel"),
  "sofia-lind": p("1494790108377-be9c29b29330", "Portrait of Sofia Lind", "michaeldam"),
  "arjun-rao": p("1774437676976-655ad890b6ff", "Portrait of Arjun Rao", "tanmayabhaymahajan"),
};
