import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { AnimatedTitle } from "../animations/AnimatedTitle";
import { Reveal } from "../animations/Reveal";

interface Props {
  index: string;
  label: string;
  id: string;
  title: string;
  /** Phrase inside `title` to emphasise (marker on light, gradient on dark). */
  highlight?: string;
  highlightVariant?: "marker" | "gradient";
  description?: ReactNode;
  className?: string;
}

/** Sticker-style eyebrow (index + label) → h2 → optional supporting text. */
export function SectionHeading({ index, label, id, title, highlight, highlightVariant, description, className }: Props) {
  return (
    <Reveal className={cn("max-w-3xl", className)}>
      <p className="t-meta mb-6 inline-flex items-center gap-2 rounded-full border-2 border-[var(--c-border)] bg-canvas py-1 pl-1 pr-4 shadow-[2px_2px_0_0_var(--c-border)]">
        <span className="rounded-full bg-accent px-2.5 py-1 text-on-accent">{index}</span>
        {label}
      </p>
      <h2 id={id} className="t-h2">
        <AnimatedTitle text={title} highlight={highlight} variant={highlightVariant} />
      </h2>
      {description && <p className="t-lead mt-6 max-w-2xl text-muted">{description}</p>}
    </Reveal>
  );
}
