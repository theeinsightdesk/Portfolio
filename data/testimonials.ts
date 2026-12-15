import type { Testimonial } from "@/types";

/**
 * ✏️  Add a testimonial by adding an object to this array — use real words from real people, with their permission.
 * Optionally add `avatar: { src: "/images/people/name.jpg", alt: "Name" }`; otherwise an initials badge is shown.
 * Entries marked `placeholder: true` show a "Sample" badge (and are hidden when NEXT_PUBLIC_HIDE_PLACEHOLDERS=true).
 * With no entries, the whole section (and its nav link) disappears.
 */
export const testimonials: Testimonial[] = [
  {
    id: "venkat-scholar-it-solutions",
    quote:
      "The Claude training classes were exceptional. The trainer explained every concept clearly, shared practical examples, and ensured everyone understood the material thoroughly. Thanks to their guidance, I gained the confidence to use Claude effectively in real-world projects. Highly recommended!",
    name: "Venkat",
    organization: "Scholar IT Solutions",
  },
  {
    id: "data-science-student",
    quote:
      "I found this LLM training extremely valuable. Difficult concepts were explained clearly, and I now have a solid understanding of how LLMs work and how to use them in my studies and projects.",
    role: "Bachelor's student in Data Science",
  },
  {
    id: "devops-ml-engineer",
    quote:
      "I really enjoyed your sessions on LLMs and ML. You explained the concepts in a very simple and understandable way, with good examples that made learning easier. I liked the way you connected the topics with real-time applications. Thanks for sharing your knowledge and taking the time to explain everything so patiently. I learned a lot from your sessions!",
    role: "DevOps Engineer, Machine Learning",
    badge: "professional",
  },
];
