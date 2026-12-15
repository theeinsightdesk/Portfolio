export interface ImageAsset {
  /** Path under /public (e.g. "/images/portrait.jpg") or an https URL allowed in next.config.ts */
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export type SocialId = "linkedin" | "youtube" | "instagram" | "whatsapp" | "email";

export interface SocialLink {
  id: SocialId;
  label: string;
  /** Leave empty to hide the link everywhere it is rendered. */
  href: string;
}

export interface Profile {
  /** Brand / channel name, e.g. "The Insight Desk". Used in titles, footer and the logo alt text. */
  brand: string;
  /** Hero supporting line. */
  intro: string;
  /** About-section paragraphs. */
  bio: string[];
  /** Topic areas (categories — not claims that each has been presented). */
  topics: string[];
  /** The few topics shown as pills in About — sized to fit on one line at 1280px+. The full list above feeds the marquee. */
  featuredTopics: string[];
  /** Footer positioning statement. */
  positioning: string;
}

export interface Session {
  id: string;
  title: string;
  topic: string;
  description: string;
  /** ISO date, e.g. "2025-03-14". */
  date?: string;
  organization?: string;
  audience?: string;
  presentationUrl?: string;
  recordingUrl?: string;
  /** Optional: pins this session first in the list. */
  featured?: boolean;
  /** Marks sample content. Hidden when NEXT_PUBLIC_HIDE_PLACEHOLDERS=true. */
  placeholder?: boolean;
}

export interface Testimonial {
  id: string;
  /** What they said — use their real words, with permission. */
  quote: string;
  /** Person's name. Optional — when omitted, the role leads the card (e.g. "Bachelor's student in Data Science"). */
  name?: string;
  /** Role / designation, e.g. "Student" or "Programme Lead". */
  role?: string;
  organization?: string;
  /** Optional photo (with their permission). Omit to show an initials badge. */
  avatar?: ImageAsset;
  /** Icon for the badge when there is no name or photo. Defaults to "student". */
  badge?: "student" | "professional";
  /** Marks sample content. Hidden when NEXT_PUBLIC_HIDE_PLACEHOLDERS=true. */
  placeholder?: boolean;
}
