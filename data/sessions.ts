import type { Session } from "@/types";

/**
 * ✏️  Add a session by adding an object to this array.
 * Optional fields: date ("2025-03-14"), organization, audience, presentationUrl, recordingUrl.
 * Add them once you have the real details — nothing is shown for fields that are left out.
 * (Entries marked `placeholder: true` would show a "Sample" badge; these are no longer samples.)
 */
export const sessions: Session[] = [
  {
    id: "large-language-models",
    title: "Large Language Models, Explained",
    topic: "Large Language Models",
    description:
      "How LLMs actually work, from tokens and training to why they sometimes get things wrong — explained simply, with practical examples.",
    // presentationUrl: "https://…",
    // recordingUrl: "https://…",
  },
  {
    id: "claude",
    title: "Getting Started with Claude",
    topic: "Claude",
    description:
      "A hands-on look at working with Claude and Claude Code to write, understand and ship software faster.",
  },
  {
    id: "artificial-intelligence",
    title: "AI Without the Jargon",
    topic: "Artificial Intelligence",
    description:
      "What AI can and can't do today, and how beginners can start learning and using it with confidence.",
  },
  {
    id: "prompt-engineering",
    title: "Prompt Engineering Essentials",
    topic: "Prompt Engineering",
    description:
      "Practical techniques for writing clear prompts that get consistent, useful answers from AI tools.",
  },
];
