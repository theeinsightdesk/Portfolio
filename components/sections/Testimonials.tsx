import { getTestimonials } from "@/lib/content";
import { Reveal } from "../animations/Reveal";
import { Container } from "../layout/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { TestimonialCard } from "../ui/TestimonialCard";

export function Testimonials() {
  const list = getTestimonials();
  if (list.length === 0) return null;
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="theme-light relative isolate overflow-hidden bg-surface py-14 text-ink sm:py-16 lg:py-20">
      <Container>
        <SectionHeading index="03" label="Testimonials" id="testimonials-title" title="Kind words from the people we've learned with."
          highlight="Kind words" />

        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {list.map((t, i) => (
            <li key={t.id}>
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <TestimonialCard t={t} />
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
