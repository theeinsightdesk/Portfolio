/*
 * Adapted from Uiverse.io by david-mohseni - https://uiverse.io/david-mohseni
 * (round social icons that reveal a tooltip on hover)
 *
 * Adapted: driven by data/social-links.ts (links without a URL aren't rendered), real <a> links for keyboard
 * and screen-reader users, class names scoped under `social-tip`, styles live in app/globals.css.
 */
import { socialLinks } from "@/data/social-links";
import { cn } from "@/lib/utils";
import { socialIcons } from "./social-icons";

export function SocialTooltipIcons({ className, includeEmail }: { className?: string; includeEmail?: boolean }) {
  const links = socialLinks.filter((l) => (includeEmail || l.id !== "email") && l.href);
  if (links.length === 0) return null;
  return (
    <ul aria-label="Social links" className={cn("social-tip", className)}>
      {links.map((l) => {
        const icon = socialIcons[l.id];
        const external = l.id !== "email";
        return (
          <li key={l.id}>
            <a
              href={l.href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              aria-label={external ? `${l.label} (opens in a new tab)` : l.label}
              data-brand={l.id}
              className="social-tip__item"
            >
              <span aria-hidden className="social-tip__tooltip">{l.label}</span>
              <svg aria-hidden viewBox={icon.viewBox} className="social-tip__icon">{icon.path}</svg>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
