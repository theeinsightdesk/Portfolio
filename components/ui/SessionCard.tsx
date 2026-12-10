import { formatDate, isHttpUrl } from "@/lib/utils";
import type { Session } from "@/types";
import { ArrowUpRight, FileText, PlayCircle } from "lucide-react";

/** Date · organization · audience, or a hint when nothing is filled in yet. */
function Meta({ session }: { session: Session }) {
  const bits = [formatDate(session.date), session.organization, session.audience].filter(Boolean);
  if (bits.length) return <p className="t-meta text-muted">{bits.join("  ·  ")}</p>;
  // Only sample entries show an editing hint; real sessions without details simply show nothing.
  return session.placeholder ? <p className="t-meta text-muted">Date &amp; audience — add in data/sessions.ts</p> : null;
}

/** Presentation / recording links (only the ones that exist). */
function Resources({ session }: { session: Session }) {
  const links = [
    isHttpUrl(session.presentationUrl) && { href: session.presentationUrl, label: "Presentation", Icon: FileText },
    isHttpUrl(session.recordingUrl) && { href: session.recordingUrl, label: "Recording", Icon: PlayCircle },
  ].filter(Boolean) as { href: string; label: string; Icon: typeof FileText }[];
  if (!links.length) return null;
  return (
    <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
      {links.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="t-nav group/link inline-flex min-h-11 items-center gap-2 underline decoration-accent decoration-4 underline-offset-[6px] hover:decoration-[var(--c-ink)]"
          >
            <Icon aria-hidden className="size-4" />
            {label}
            <ArrowUpRight aria-hidden className="size-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function SampleBadge() {
  return (
    <span className="t-meta ml-3 rounded-full border-2 border-[var(--c-border)] bg-accent px-2 py-0.5 align-middle text-on-accent">
      Sample
    </span>
  );
}

/** Text-only session block: topic chip, title, description, then date/organisation and resource links when they exist. */
export function SessionTile({ session }: { session: Session }) {
  return (
    <article aria-labelledby={`s-${session.id}`} className="brut brut-lift flex h-full flex-col bg-surface p-6 sm:p-7">
      <p className="t-meta inline-block self-start rounded-full border-2 border-[var(--c-border)] bg-accent px-3 py-1 text-on-accent">{session.topic}</p>
      <h3 id={`s-${session.id}`} className="t-h3 mt-5">
        {session.title}
        {session.placeholder && <SampleBadge />}
      </h3>
      <p className="t-body mt-3 text-muted">{session.description}</p>
      <div className="mt-auto">
        <Meta session={session} />
        <Resources session={session} />
      </div>
    </article>
  );
}
