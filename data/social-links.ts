import type { SocialLink } from "@/types";

/**
 * Links with an empty `href` are hidden automatically — nothing fake is shown.
 * Email comes from NEXT_PUBLIC_CONTACT_EMAIL (see .env.example); the brand address below is the default, so the
 * contact form and email links still appear on a deploy where no environment variables were set.
 */
const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "theeinsightdesk@gmail.com";

/** Public phone number (shown as written; the tel: link strips spaces). Override with NEXT_PUBLIC_CONTACT_PHONE. */
export const contactPhone = (process.env.NEXT_PUBLIC_CONTACT_PHONE || "+91 70327 30347").trim();
export const contactPhoneHref = contactPhone ? `tel:${contactPhone.replace(/[^\d+]/g, "")}` : "";

/** WhatsApp chat link built from the same phone number (digits only, as wa.me expects). */
const whatsappDefault = `https://wa.me/${contactPhone.replace(/\D/g, "")}`;

export const socialLinks: SocialLink[] = [
  { id: "linkedin", label: "LinkedIn", href: process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://www.linkedin.com/in/laxmi-g-8369ba411" },
  { id: "youtube", label: "YouTube", href: process.env.NEXT_PUBLIC_YOUTUBE_URL || "https://www.youtube.com/@theinsightDeskOfficial" },
  { id: "instagram", label: "Instagram", href: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "" },
  { id: "whatsapp", label: "WhatsApp", href: process.env.NEXT_PUBLIC_WHATSAPP_URL || whatsappDefault },
  { id: "email", label: "Email", href: email ? `mailto:${email}` : "" },
];

export const contactEmail = email;
