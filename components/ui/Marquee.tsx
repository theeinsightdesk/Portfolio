import { cn } from "@/lib/utils";

type Variant = "cyan" | "navy" | "white";

const styles: Record<Variant, { section: string; diamond: string }> = {
  cyan: {
    section: "theme-cyan bg-canvas border-y-2 border-brand-navy text-ink",
    diamond: "border-brand-navy bg-white",
  },
  navy: {
    section: "theme-dark bg-canvas border-y-2 border-accent text-ink",
    diamond: "border-accent bg-accent",
  },
  white: {
    section: "theme-light bg-canvas border-y-2 border-brand-navy text-ink",
    diamond: "border-brand-navy bg-accent",
  },
};

interface Props {
  items: string[];
  variant?: Variant;
  /** Scroll left-to-right instead of right-to-left. */
  reverse?: boolean;
  /** Loop speed (see .marquee-* in globals.css). */
  speed?: "fast" | "normal" | "slow";
  label?: string;
}

/**
 * Slow, pausable ticker band. Pure CSS; static under reduced motion.
 * Items repeat to always fill wide screens; the second copy is hidden from assistive tech.
 */
export function Marquee({ items, variant = "cyan", reverse, speed = "normal", label = "Scrolling highlights" }: Props) {
  const s = styles[variant];
  const base = items.length < 6 ? [...items, ...items, ...items] : items;
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {base.map((t, i) => (
        <li key={i} className="flex items-center">
          <span className="font-display text-lg font-extrabold tracking-tight sm:text-2xl">{t}</span>
          <span aria-hidden className={cn("mx-6 size-3 rotate-45 border-2 sm:mx-10", s.diamond)} />
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label={label} className={cn("marquee-track relative overflow-hidden py-5 sm:py-7", s.section)}>
      <div
        className={cn("animate-marquee flex w-max", `marquee-${speed}`, reverse && "[animation-direction:reverse]")}
      >
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
