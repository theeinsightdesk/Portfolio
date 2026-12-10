import { cn } from "@/lib/utils";

/**
 * Giant wordmark that bleeds off the bottom of the footer panel. Each letter lifts and lights up on hover.
 * Decorative (aria-hidden) — the brand name is already in the footer text.
 */
export function FooterWordmark({ lines, className }: { lines: string[]; className?: string }) {
  const last = lines.length - 1;
  return (
    <div aria-hidden className={cn("select-none", className)}>
      <p className="font-display font-extrabold uppercase leading-[0.82] tracking-[-0.045em] text-ink text-[14.5vw] sm:text-[9.6vw]">
        {lines.map((line, li) => (
          <span key={li} className={cn(li > 0 && "sm:ml-[0.25em]", "block whitespace-nowrap sm:inline")}>
            {[...line].map((ch, i) =>
              ch === " " ? (
                <span key={i} className="inline-block w-[0.28em]" />
              ) : (
                <span key={i} className="inline-block cursor-default transition-all duration-300 ease-out hover:-translate-y-[0.06em] hover:text-white">
                  {ch}
                </span>
              ),
            )}
            {li === last && <span className="text-white">.</span>}
          </span>
        ))}
      </p>
    </div>
  );
}
