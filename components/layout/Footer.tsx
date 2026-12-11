import { profile } from "@/data/profile";
import { contactEmail, contactPhone, contactPhoneHref, socialLinks } from "@/data/social-links";
import { navItems } from "@/lib/site";
import { ArrowUp } from "lucide-react";
import { Reveal } from "../animations/Reveal";
import { CopyEmail } from "../ui/CopyEmail";
import { FooterWordmark } from "../ui/FooterWordmark";
import { SocialTooltipIcons } from "../ui/SocialTooltipIcons";
import { Year } from "./Year";

/*
 * Footer modelled on the Watts footer: a bright panel inset on a dark page with a huge rounded top-left arch,
 * tagline + © on the left, Navigation / Support columns, an email pill with Follow-us icons on the right,
 * and an oversized wordmark bleeding off the bottom edge.
 */
const heading = "t-meta mb-4 font-bold";
const link = "inline-flex min-h-11 items-center text-[0.95rem] xl:min-h-9 transition-all duration-200 hover:translate-x-1 hover:underline hover:decoration-2 hover:underline-offset-4";

export function Footer({ items }: { items: { id: string; label: string }[] }) {
  const nav = items.length ? items : [...navItems];
  const socials = socialLinks.filter((l) => l.id !== "email" && l.href);
  const [first, ...restWords] = profile.brand.split(" ");
  const wordmark = restWords.length > 1 ? [`${first} ${restWords[0]}`, restWords.slice(1).join(" ")] : [profile.brand];

  return (
    <footer className="theme-dark bg-deep p-3 pt-6 sm:p-4 sm:pt-8">
      <div className="theme-cyan footer-gradient relative overflow-hidden rounded-[1.5rem] rounded-tl-[6rem] bg-canvas text-ink sm:rounded-[2.5rem] sm:rounded-tl-[10rem] lg:rounded-tl-[16rem]">
        <div className="relative mx-auto grid w-full max-w-[1760px] grid-cols-1 gap-12 px-6 pb-12 pt-20 sm:px-8 sm:pt-32 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:pb-16 lg:pt-28">
          {/* tagline + © */}
          <Reveal className="lg:col-span-4 lg:pr-6">
            <p className="font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">{profile.positioning}</p>
            <p className="t-body mt-5 text-[0.85rem] text-muted">
              © <Year /> {profile.brand}
              <span aria-hidden> · </span>
              <a href="#home" className="inline-flex min-h-11 items-center gap-1 font-semibold underline decoration-2 underline-offset-4 hover:decoration-white">
                Back to top <ArrowUp aria-hidden className="size-3.5" />
              </a>
            </p>
          </Reveal>

          {/* link columns */}
          <Reveal delay={0.06} className="grid grid-cols-2 gap-8 lg:col-span-4">
            <nav aria-label="Footer">
              <p className={heading}>Navigation</p>
              <ul>
                {nav.map((i) => (
                  <li key={i.id}>
                    <a href={`#${i.id}`} className={link}>{i.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <p className={heading}>Support</p>
              <ul>
                <li><a href="#contact" className={link}>Contact us</a></li>
                <li><a href="#contact" className={link}>Request a session</a></li>
                {contactEmail && (
                  <li><a href={`mailto:${contactEmail}`} className={link}>Email us</a></li>
                )}
                {contactPhone && (
                  <li><a href={contactPhoneHref} aria-label={`Call ${contactPhone}`} className={link}>{contactPhone}</a></li>
                )}
              </ul>
            </div>
          </Reveal>

          {/* email pill + follow */}
          <Reveal delay={0.12} className="lg:col-span-4">
            {contactEmail && (
              <>
                <p className={heading}>Say hello</p>
                <div className="flex items-center gap-2 rounded-full border-2 border-brand-navy bg-white p-1 pl-5 shadow-[3px_3px_0_0_#012d3b]">
                  <a href={`mailto:${contactEmail}`} className="flex min-h-11 min-w-0 flex-1 items-center text-sm font-medium text-brand-navy hover:underline">
                    <span className="truncate">{contactEmail}</span>
                  </a>
                  <CopyEmail
                    email={contactEmail}
                    className="t-button inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-brand-navy px-5 text-white transition-colors hover:bg-[#0a3f52]"
                  />
                </div>
              </>
            )}
            {socials.length > 0 && (
              <>
                <p className={`${heading} mt-8`}>Follow us</p>
                <SocialTooltipIcons />
              </>
            )}
          </Reveal>
        </div>

        {/* giant wordmark bleeding off the bottom */}
        <Reveal y={60} className="relative overflow-hidden px-4 sm:px-6 lg:px-10">
          <FooterWordmark lines={wordmark} className="-mb-[1.6vw] sm:-mb-[1vw]" />
        </Reveal>
      </div>
    </footer>
  );
}
