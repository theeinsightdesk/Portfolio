import type { SocialLink } from "@/types";

/**
 * Links with an empty `href` are hidden automatically — nothing fake is shown.
 * Email comes from NEXT_PUBLIC_CONTACT_EMAIL (see .env.example).
 */
const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "";

export const socialLinks: SocialLink[] = [
  { id: "linkedin", label: "LinkedIn", href: process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://www.linkedin.com/in/laxmi-g-8369ba411" },
  { id: "youtube", label: "YouTube", href: process.env.NEXT_PUBLIC_YOUTUBE_URL || "https://www.youtube.com/@theinsightDeskOfficial" },
  { id: "instagram", label: "Instagram", href: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "" },
  { id: "twitter", label: "Twitter", href: process.env.NEXT_PUBLIC_TWITTER_URL || "" },
  { id: "whatsapp", label: "WhatsApp", href: process.env.NEXT_PUBLIC_WHATSAPP_URL || "" },
  { id: "email", label: "Email", href: email ? `mailto:${email}` : "" },
];

export const contactEmail = email;
