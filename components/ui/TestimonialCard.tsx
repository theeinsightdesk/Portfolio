import type { Testimonial } from "@/types";
import { Briefcase, GraduationCap } from "lucide-react";
import Image from "next/image";

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

/** Dashed "blueprint" card: avatar + name/role, then the quote. Solidifies and lifts on hover. */
export function TestimonialCard({ t }: { t: Testimonial }) {
  // With a name: name on top, "role at organization" below. Without one: the role leads and the organization follows.
  const title = t.name ?? t.role ?? t.organization ?? "";
  const subtitle = t.name ? [t.role, t.organization].filter(Boolean).join(" at ") : t.role ? t.organization : undefined;
  return (
    <figure className="group relative h-full border border-dashed border-brand-navy/50 bg-canvas bg-[linear-gradient(rgb(1_45_59/0.06)_1px,transparent_1px),linear-gradient(90deg,rgb(1_45_59/0.06)_1px,transparent_1px)] bg-[size:26px_26px] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-solid hover:border-brand-navy hover:shadow-[5px_5px_0_0_#012d3b] sm:p-8">
      <div className="flex items-center gap-4">
        {t.avatar ? (
          <Image src={t.avatar.src} alt={t.avatar.alt} width={64} height={64} className="size-16 shrink-0 rounded-full border-2 border-brand-navy object-cover" />
        ) : (
          <span aria-hidden className="flex size-16 shrink-0 items-center justify-center rounded-full border-2 border-brand-navy bg-accent font-display text-xl font-extrabold text-on-accent transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-105">
            {t.name ? initials(t.name) : t.badge === "professional" ? <Briefcase className="size-7" strokeWidth={2.25} /> : <GraduationCap className="size-7" strokeWidth={2.25} />}
          </span>
        )}
        <figcaption className="min-w-0">
          <span className="block font-display text-lg font-bold leading-tight">
            {title}
            {t.placeholder && <span className="t-meta ml-2 rounded-full border-2 border-brand-navy bg-accent px-2 py-0.5 align-middle text-on-accent">Sample</span>}
          </span>
          {subtitle && <span className="block text-sm text-muted">{subtitle}</span>}
        </figcaption>
      </div>
      <blockquote className="mt-5 text-base leading-relaxed">{t.quote}</blockquote>
    </figure>
  );
}
