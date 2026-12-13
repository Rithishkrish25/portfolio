/**
 * Canonical site URL for metadata, sitemap, and robots.
 * Set NEXT_PUBLIC_SITE_URL to the production domain when one is connected
 * (e.g. https://rithishkrishna.dev). Until then this falls back to the
 * current Vercel preview deployment so absolute OG/canonical URLs resolve.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://portfolio-git-portfolio-improvements-pheonix17.vercel.app"
).replace(/\/$/, "");
