import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import type { AnchorHTMLAttributes } from "react";

type Variant = "primary" | "outline" | "ghost";

const base =
  "t-button group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 transition-all duration-200 disabled:pointer-events-none disabled:opacity-60";

/** Outline + hard offset shadow that lifts on hover and presses in on click. */
const brutal =
  "border-2 border-[var(--c-border)] shadow-[3px_3px_0_0_var(--c-border)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_var(--c-border)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none";

const variants: Record<Variant, string> = {
  primary: `${brutal} bg-accent text-on-accent`,
  outline: `${brutal} bg-canvas text-ink hover:bg-surface`,
  ghost: "px-1 text-ink underline decoration-accent decoration-4 underline-offset-[6px] hover:decoration-[var(--c-ink)]",
};

interface CommonProps {
  variant?: Variant;
  arrow?: boolean;
}

const Arrow = () => (
  <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
);

export function ButtonLink({
  variant = "primary",
  arrow,
  className,
  children,
  ...rest
}: CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={cn(base, variants[variant], className)} {...rest}>
      {children}
      {arrow && <Arrow />}
    </a>
  );
}
