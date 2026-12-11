import { profile } from "@/data/profile";
import { contactEmail, contactPhone, socialLinks } from "@/data/social-links";
import { siteUrl } from "./site";

const org = `${siteUrl}/#organization`;
const site = `${siteUrl}/#website`;
const page = `${siteUrl}/#webpage`;

export const siteDescription =
  "Technical sessions and conversations on AI, machine learning, generative AI and LLMs — practical learning for students, beginners and working professionals.";

/** schema.org @graph: Organization + WebSite + WebPage. Only real, visible facts. */
export function buildStructuredData() {
  const sameAs = socialLinks.filter((l) => l.id !== "email" && l.id !== "whatsapp" && l.href).map((l) => l.href);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": org,
        name: profile.brand,
        url: siteUrl,
        logo: { "@type": "ImageObject", url: `${siteUrl}/images/logo.png`, width: 1115, height: 435 },
        description: siteDescription,
        slogan: profile.positioning,
        knowsAbout: profile.topics,
        ...(sameAs.length ? { sameAs } : {}),
        ...(contactEmail ? { email: contactEmail } : {}),
        ...(contactPhone ? { telephone: contactPhone.replace(/\s/g, "") } : {}),
        ...(contactEmail || contactPhone
          ? {
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "enquiries",
                ...(contactEmail ? { email: contactEmail } : {}),
                ...(contactPhone ? { telephone: contactPhone.replace(/\s/g, "") } : {}),
                areaServed: "IN",
                availableLanguage: ["en"],
              },
            }
          : {}),
      },
      {
        "@type": "WebSite",
        "@id": site,
        url: siteUrl,
        name: profile.brand,
        description: siteDescription,
        inLanguage: "en",
        publisher: { "@id": org },
      },
      {
        "@type": "WebPage",
        "@id": page,
        url: siteUrl,
        name: `${profile.brand} — AI, ML & Generative AI sessions`,
        description: siteDescription,
        inLanguage: "en",
        isPartOf: { "@id": site },
        about: { "@id": org },
        primaryImageOfPage: { "@type": "ImageObject", url: `${siteUrl}/opengraph-image.png` },
      },
    ],
  };
}

/** Serialise for an inline <script type="application/ld+json">: neutralise anything that could end the tag. */
export const toJsonLd = (data: unknown) =>
  JSON.stringify(data).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
