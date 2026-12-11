import { profile } from "@/data/profile";
import { contactEmail, contactPhone, socialLinks } from "@/data/social-links";
import { getSessions } from "@/lib/content";
import { navItems, siteUrl } from "@/lib/site";
import { formatDate } from "@/lib/utils";
import { siteDescription } from "@/lib/structured-data";

/**
 * /llms.txt — a plain-text, answer-first summary for AI assistants and answer engines (llmstxt.org convention).
 * Generated from the same data files as the page, so it never drifts.
 */
export function GET() {
  const { featured, rest } = getSessions();
  const sessions = (featured ? [featured, ...rest] : rest).filter((s) => !s.placeholder);
  const links = socialLinks.filter((l) => l.id !== "email" && l.href);

  const lines = [
    `# ${profile.brand}`,
    "",
    `> ${siteDescription}`,
    "",
    profile.positioning,
    "",
    "## Pages",
    ...navItems.map((i) => `- [${i.label}](${siteUrl}/#${i.id})`),
    "",
    "## Topics",
    ...profile.topics.map((t) => `- ${t}`),
    ...(sessions.length ? ["", "## Sessions", ...sessions.map((s) => `- ${s.title} (${s.topic})${formatDate(s.date) ? ` — ${formatDate(s.date)}` : ""}`)] : []),
    "",
    "## About",
    ...profile.bio.flatMap((p) => [p, ""]),
    "## Contact",
    ...(contactEmail ? [`- Email: ${contactEmail}`] : []),
    ...(contactPhone ? [`- Phone: ${contactPhone}`] : []),
    ...links.map((l) => `- ${l.label}: ${l.href}`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
