# Personal Portfolio — Technology · Knowledge · Conversations

A single-page, editorial personal portfolio built with **Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Motion**.
Sessions and testimonials are plain TypeScript data — no CMS, no database.

## Run it

```bash
npm install
cp .env.example .env.local   # then edit values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
npm run lint && npx tsc --noEmit
```

## Make it yours (all content lives in `data/`)

| File | What to edit |
| --- | --- |
| `data/profile.ts` | Brand name, intro, bio, topics, the few `featuredTopics` shown as pills (no personal name or photo is used anywhere) |
| `data/sessions.ts` | Add an object per session (title, topic, date, organization, image, `presentationUrl`, `recordingUrl`). One may be `featured: true`. |
| `data/testimonials.ts` | Add an object per testimonial (quote, name, role, organization). Use real words with permission. |
| `data/social-links.ts` + `.env.local` | LinkedIn and YouTube (both default to the brand's pages) / email. Empty values are hidden everywhere. |
| `app/globals.css` | Colour tokens (`--color-*`) and the type scale (`.t-hero`, `.t-h2`, …) |

**Placeholders:** every entry marked `placeholder: true` is sample content and shows a "Sample" badge. Replace it and delete the flag.
To hide all remaining samples at once set `NEXT_PUBLIC_HIDE_PLACEHOLDERS=true`. Sections with no entries (and their nav links) disappear automatically.

**Images:** drop files in `public/images/` and reference them as `/images/…`. Session cards are text-only.
Remote images need their host in `images.remotePatterns` in `next.config.ts`.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Production domain (canonical URL, sitemap, OG, JSON-LD). **Set before deploying.** |
| `NEXT_PUBLIC_CONTACT_PHONE` | Public phone number, shown as a tap-to-call link in Contact and the footer (defaults to the brand number). |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Contact email. If empty, the email link and form are hidden. |
| `NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_YOUTUBE_URL`, `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_WHATSAPP_URL` | Social links shown as tooltip icons in Contact and the footer (hidden when empty). WhatsApp defaults to a chat with the contact phone number (`https://wa.me/<digits>`) |
| `NEXT_PUBLIC_FORM_ENDPOINT` | Optional form backend (e.g. a Formspree URL). Without it, the form opens a pre-filled email draft and says so — it never claims a message was sent. |
| `NEXT_PUBLIC_HIDE_PLACEHOLDERS` | `true` hides sample entries |

`NEXT_PUBLIC_*` values are bundled into the browser — never put secrets in them.

## Deploy

**Vercel (simplest):** push to GitHub → import the repo → add the env vars above → deploy.
**Anywhere with Node 20+:** `npm run build && npm start` behind a reverse proxy with HTTPS.
Security headers (nosniff, frame-ancestors, HSTS, referrer, permissions) are set in `next.config.ts`.

## Structure

```
app/            layout (fonts, metadata), page, loading / error / not-found, robots, sitemap, llms.txt, icons, share image (static PNG)
components/
  layout/       Navbar, MobileMenu, SectionDots, Footer, Container, Year
  sections/     Hero, About, Sessions, Testimonials, Contact
  ui/           ButtonLink, SectionHeading, SessionCard, TestimonialCard, Marquee, TopicPills, LogoReveal,
                ContactForm, CopyEmail, SocialTooltipIcons, FooterWordmark, Logo
  animations/   Reveal, TextReveal, AnimatedTitle, ScrollWords, ScrollProgress, HorizontalReel, Magnetic
                (all honour prefers-reduced-motion)
data/ lib/ types/
public/         images (logo, mark), video (logo reveal)
```

## Notes
- Next.js 16 with `cacheComponents`: avoid `new Date()`/`Math.random()` in server components (see `components/layout/Year.tsx`).
- Copyright year is client-resolved; fallback is 2026.
