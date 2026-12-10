import { profile } from "@/data/profile";
import { Magnetic } from "../animations/Magnetic";
import { Reveal } from "../animations/Reveal";
import { TextReveal } from "../animations/TextReveal";
import { ButtonLink } from "../ui/Button";
import { LogoReveal } from "../ui/LogoReveal";

interface Props { hasSessions: boolean }

/** Wraps one phrase of the intro in the shimmer effect (falls back to plain text if it isn't found). */
function withShimmer(text: string, phrase: string) {
  const i = text.indexOf(phrase);
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <span className="shimmer font-bold">{phrase}</span>
      {text.slice(i + phrase.length)}
    </>
  );
}

/**
 * One continuous navy scene that fills the first screen (its parent in app/page.tsx is min-h-svh): text on the left, the looping logo-reveal video on the right fading into the navy
 * (no hard seam). Below xl it stacks: text first, then the video melting up into it.
 */
export function Hero({ hasSessions }: Props) {
  return (
    <section id="home" aria-labelledby="hero-title" className="theme-dark dots relative isolate flex flex-1 flex-col overflow-hidden bg-canvas pt-16 text-ink">
      <div className="hero-split grid flex-1 content-center">
        {/* left: text — aligned with the page container on wide screens */}
        <div className="hero-copy flex flex-col justify-center px-5 py-14 sm:px-7 sm:py-14 lg:py-16 lg:pl-10 lg:pr-6 xl:pl-[max(2.5rem,calc((100vw-1360px)/2+2.5rem))] xl:pr-8">
          <h1 id="hero-title" className="t-hero" aria-label={`${profile.brand}: Technology. Knowledge. Conversations.`}>
            <TextReveal lines={["Technology.", "Knowledge.", "Conversations."]} accentLast />
          </h1>

          <Reveal delay={0.5} className="mt-8 max-w-xl sm:mt-10">
            <p className="t-lead text-ink/85">{withShimmer(profile.intro, "sharing knowledge")}</p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
              {hasSessions && (
                <Magnetic className="block">
                  <ButtonLink href="#sessions" arrow className="w-full sm:w-auto">Explore our sessions</ButtonLink>
                </Magnetic>
              )}
              <Magnetic className="block">
                <ButtonLink href="#contact" variant="outline" className="w-full sm:w-auto">Let&apos;s connect</ButtonLink>
              </Magnetic>
            </div>
          </Reveal>
        </div>

        {/* right: full-bleed logo reveal */}
        <LogoReveal className="-mt-4 pb-4 sm:-mt-8 xl:mt-0 xl:pb-0" />
      </div>
    </section>
  );
}
