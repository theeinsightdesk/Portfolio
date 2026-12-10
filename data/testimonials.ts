import type { Testimonial } from "@/types";

/**
 * ✏️  Add a testimonial by adding an object to this array — use real words from real people, with their permission.
 * Optionally add `avatar: { src: "/images/people/name.jpg", alt: "Name" }`; otherwise an initials badge is shown.
 * Entries marked `placeholder: true` are SAMPLE text (not real feedback). Replace them and delete the flag,
 * or set NEXT_PUBLIC_HIDE_PLACEHOLDERS=true. With no entries, the whole section (and its nav link) disappears.
 */
const sample = (n: number): Testimonial => ({
  id: `sample-${n}`,
  quote: "Replace this with a real testimonial — a sentence or two about what the session or conversation meant to them.",
  name: "Name",
  role: "Role or designation",
  organization: "Organization",
  placeholder: true,
});

export const testimonials: Testimonial[] = [1, 2, 3, 4, 5, 6].map(sample);
