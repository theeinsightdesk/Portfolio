import { getSessions } from "@/lib/content";
import { HorizontalReel } from "../animations/HorizontalReel";
import { Magnetic } from "../animations/Magnetic";
import { Reveal } from "../animations/Reveal";
import { Container } from "../layout/Container";
import { ButtonLink } from "../ui/Button";
import { SectionHeading } from "../ui/SectionHeading";
import { SessionTile } from "../ui/SessionCard";

export function Sessions() {
  const { featured, rest } = getSessions();
  const list = featured ? [featured, ...rest] : rest; // featured only affects ordering — every session gets an equal block
  if (list.length === 0) return null;
  return (
    <section id="sessions" aria-labelledby="sessions-title" className="theme-dark dots relative isolate bg-canvas pb-14 pt-14 text-ink sm:pb-16 sm:pt-16 lg:pb-20 lg:pt-0">
      <HorizontalReel
        header={
          <Container>
            <SectionHeading
              index="02"
              label="Technical sessions"
              id="sessions-title"
              title="Sharing knowledge through sessions."
              highlight="knowledge"
              highlightVariant="gradient"
              description="Exploring technology, breaking down complex concepts and helping others learn through practical knowledge-sharing sessions."
            />
          </Container>
        }
      >
        {list.map((s, i) => (
          <li key={s.id} className="hs-item">
            <Reveal delay={(i % 4) * 0.07} className="h-full">
              <SessionTile session={s} />
            </Reveal>
          </li>
        ))}
      </HorizontalReel>

      <Container>
        <Reveal className="mt-10 flex flex-col items-start gap-5 border-t-2 border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="t-h4 shimmer">Interested in a session or workshop? Let&apos;s connect.</p>
          <Magnetic>
            <ButtonLink href="#contact" arrow>
              Get in touch
            </ButtonLink>
          </Magnetic>
        </Reveal>
      </Container>
    </section>
  );
}
