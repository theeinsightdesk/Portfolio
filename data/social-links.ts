import type { SocialLink } from "@/types";

/**
 * Links with an empty `href` are hidden automatically — nothing fake is shown.
 * Email comes from NEXT_PUBLIC_CONTACT_EMAIL (see .env.example); the brand address below is the default, so the
 * contact form and email links still appear on a deploy where no environment variables were set.
 */
const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "theeinsightdesk@gmail.com";

export const socialLinks: SocialLink[] = [
  { id: "linkedin", label: "LinkedIn", href: process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://www.linkedin.com/in/laxmi-g-8369ba411" },
  { id: "youtube", label: "YouTube", href: process.env.NEXT_PUBLIC_YOUTUBE_URL || "https://www.youtube.com/@theinsightDeskOfficial" },
  { id: "instagram", label: "Instagram", href: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "" },
  { id: "twitter", label: "Twitter", href: process.env.NEXT_PUBLIC_TWITTER_URL || "" },
  { id: "whatsapp", label: "WhatsApp", href: process.env.NEXT_PUBLIC_WHATSAPP_URL || "" },
  { id: "email", label: "Email", href: email ? `mailto:${email}` : "" },
];

export const contactEmail = email;
