/**
 * PAGES_BASE is set only by `npm run build:pages` (GitHub Pages static export).
 * Normal `npm run build` produces the full server build with API routes.
 */
const pages = process.env.PAGES_BASE;
/** @type {import('next').NextConfig} */
export default {
  reactStrictMode: true,
  poweredByHeader: false,
  ...(pages && { output: "export", basePath: pages, trailingSlash: true, images: { unoptimized: true } }),
};
