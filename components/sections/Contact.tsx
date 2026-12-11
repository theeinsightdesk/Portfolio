import { contactEmail, contactPhone, contactPhoneHref } from "@/data/social-links";
import { Phone } from "lucide-react";
import { Reveal } from "../animations/Reveal";
import { Container } from "../layout/Container";
import { ContactForm } from "../ui/ContactForm";
import { SectionHeading } from "../ui/SectionHeading";
import { SocialTooltipIcons } from "../ui/SocialTooltipIcons";

const collaborations = [
  "Technical sessions",
  "Workshops",
  "Knowledge-sharing initiatives",
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="theme-cyan dots relative isolate overflow-hidden bg-canvas py-14 text-ink sm:py-16 lg:py-20">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <SectionHeading
              index="04"
              label="Contact"
              id="contact-title"
              title="Have something worth sharing?"
              highlight="worth sharing?"
              description="Let's connect, exchange ideas and create meaningful learning experiences."
            />
            <Reveal delay={0.1}>
              <p className="t-meta mb-4 mt-8">Open to</p>
              <ul className="border-t-2 border-brand-navy">
                {collaborations.map((c) => (
                  <li key={c} className="group flex items-center gap-3 border-b-2 border-brand-navy py-3 transition-[padding] duration-300 hover:pl-3">
                    <span aria-hidden className="size-2.5 rotate-45 border-2 border-brand-navy bg-white transition-transform duration-300 group-hover:rotate-[225deg] group-hover:bg-brand-navy" />
                    <span className="t-body font-semibold">{c}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 space-y-6">
                {contactEmail && (
                  <a
                    href={`mailto:${contactEmail}`}
                    className="inline-flex min-h-11 items-center break-all font-display text-lg font-extrabold tracking-tight underline decoration-white decoration-4 underline-offset-[6px] hover:decoration-brand-navy sm:text-xl"
                  >
                    {contactEmail}
                  </a>
                )}
                {contactPhone && (
                  <a
                    href={contactPhoneHref}
                    aria-label={`Call ${contactPhone}`}
                    className="group flex min-h-11 w-fit items-center gap-3 font-display text-lg font-extrabold tracking-tight underline decoration-white decoration-4 underline-offset-[6px] hover:decoration-brand-navy sm:text-xl"
                  >
                    <Phone aria-hidden className="size-5 transition-transform group-hover:-rotate-12" />
                    {contactPhone}
                  </a>
                )}
                <div className="pt-12">
                  <SocialTooltipIcons includeEmail />
                </div>
              </div>
            </Reveal>
          </div>

          {contactEmail && (
            <Reveal delay={0.15} className="lg:col-span-5 lg:col-start-8">
              <ContactForm email={contactEmail} />
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  );
}
