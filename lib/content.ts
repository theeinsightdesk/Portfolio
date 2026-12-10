import { sessions } from "@/data/sessions";
import { testimonials } from "@/data/testimonials";
import type { Session, Testimonial } from "@/types";
import { hidePlaceholders } from "./site";

const visible = <T extends { placeholder?: boolean }>(items: T[]) =>
  hidePlaceholders ? items.filter((i) => !i.placeholder) : items;

/** Sessions split into the (optional) featured one and the rest, newest first when dated. */
export function getSessions(): { featured?: Session; rest: Session[] } {
  const list = visible(sessions);
  const featured = list.find((s) => s.featured) ?? undefined;
  const rest = list.filter((s) => s !== featured);
  return { featured, rest };
}

export function getTestimonials(): Testimonial[] {
  return visible(testimonials);
}
