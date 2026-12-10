/**
 * Production domain, in order of preference:
 *  1. NEXT_PUBLIC_SITE_URL (set this to your custom domain),
 *  2. Vercel's production URL (provided automatically at build time),
 *  3. Vercel's deployment URL,
 *  4. localhost for local development.
 */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : "http://localhost:3000")
).replace(/\/$/, "");

if (process.env.NODE_ENV === "production" && siteUrl.startsWith("http://localhost")) {
  console.warn("[seo] No site URL found — set NEXT_PUBLIC_SITE_URL so canonical URLs, sitemap and structured data use your real domain.");
}

export const hidePlaceholders =
  process.env.NEXT_PUBLIC_HIDE_PLACEHOLDERS === "true";

/** Optional: a form backend (e.g. Formspree). When unset the form drafts an email instead. */
export const formEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "";

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "sessions", label: "Sessions" },
  { id: "testimonials", label: "Testimonials" },
  { id: "contact", label: "Contact" },
] as const;
