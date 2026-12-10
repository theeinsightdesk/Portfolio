import { profile } from "@/data/profile";
import { socialLinks } from "@/data/social-links";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Reveal } from "../animations/Reveal";
import { ScrollWords } from "../animations/ScrollWords";
import { Container } from "../layout/Container";
import { TopicPills } from "../ui/TopicPills";
import { SectionHeading } from "../ui/SectionHeading";

export function About() {
  const linkedin = socialLinks.find((l) => l.id === "linkedin" && l.href);
  return (
    <section id="about" aria-labelledby="about-title" className="theme-light relative isolate flex min-h-[calc(100svh-4.125rem)] flex-col justify-center overflow-hidden bg-canvas py-14 text-ink sm:py-16 lg:py-20">
      <Container>
        <SectionHeading index="01" label="About" id="about-title" title="About The Insight Desk." highlight="Insight Desk." />

        {/* the quote card stretches to the height of the text beside it, so no blank column is left underneath */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-12 lg:grid-cols-12 lg:items-stretch lg:gap-16">
          <Reveal className="lg:col-span-5">
            <figure className="brut brut-lift group relative flex h-full min-h-64 flex-col justify-between overflow-hidden !rounded-[2rem] bg-accent p-8 !shadow-[8px_8px_0_0_var(--c-shadow)] sm:p-10">
              <Image src="/images/mark-dark.png" alt="" width={480} height={435} sizes="320px" aria-hidden className="pointer-events-none absolute -bottom-10 -right-10 w-56 opacity-20 transition-all duration-700 group-hover:-translate-y-2 group-hover:rotate-[-6deg] group-hover:opacity-40" />
              <p className="t-meta inline-block self-start rounded-full border-2 border-brand-navy bg-white px-3 py-1 text-brand-navy">What we&apos;re about</p>
              <blockquote className="t-h3 relative mt-6 !text-[clamp(1.3rem,2.2vw,1.75rem)] text-on-accent">{profile.positioning}</blockquote>
            </figure>
          </Reveal>

          <Reveal className="max-w-2xl space-y-5 lg:col-span-7">
            {profile.bio.map((p, i) =>
              i === 0 ? (
                <ScrollWords key={i} text={p} className="t-lead font-medium" />
              ) : (
                <p key={i} className="t-body text-muted">
                  {p}
                </p>
              ),
            )}
            {linkedin && (
              <a
                href={linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="t-nav group inline-flex min-h-11 items-center gap-2 underline decoration-accent decoration-4 underline-offset-[6px] hover:decoration-ink"
              >
                Follow us on LinkedIn
                <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </Reveal>
        </div>

        <Reveal className="mt-10 lg:mt-12">
          <p className="t-meta mb-4 text-muted">Topics we explore</p>
          <TopicPills items={profile.featuredTopics} />
        </Reveal>
      </Container>
    </section>
  );
}
