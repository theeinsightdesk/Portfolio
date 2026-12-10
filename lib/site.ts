/** Configurable production domain — never hard-code one. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/$/, "");

if (process.env.NODE_ENV === "production" && !process.env.NEXT_PUBLIC_SITE_URL) {
  console.warn("[seo] NEXT_PUBLIC_SITE_URL is not set — canonical URLs, sitemap and structured data will point at http://localhost:3000.");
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
