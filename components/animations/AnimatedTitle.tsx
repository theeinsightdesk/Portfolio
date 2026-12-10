"use client";

import { motion, useReducedMotion } from "motion/react";
import { Fragment } from "react";

const ease = [0.22, 1, 0.36, 1] as const;
const view = { once: true, margin: "0px 0px -10% 0px" } as const;

interface Props {
  text: string;
  /** A phrase inside `text` to emphasise. */
  highlight?: string;
  /** "marker" draws a highlighter bar behind it; "gradient" tints the letters (for dark backgrounds). */
  variant?: "marker" | "gradient";
}

/**
 * Heading text that rises word-by-word from a mask when scrolled into view,
 * then (optionally) draws a highlighter under — or applies a gradient to — one phrase.
 * Reads as normal text to assistive tech; plain text under reduced motion.
 */
export function AnimatedTitle({ text, highlight, variant = "marker" }: Props) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const hw = highlight ? highlight.split(" ") : [];
  const start = hw.length ? words.findIndex((_, i) => words.slice(i, i + hw.length).join(" ") === hw.join(" ")) : -1;
  const end = start >= 0 ? start + hw.length : -1;

  if (reduce) {
    if (start < 0) return <>{text}</>;
    return (
      <>
        {words.slice(0, start).join(" ")}{" "}
        <span className={variant === "marker" ? "marker" : "gradient-text"}>{words.slice(start, end).join(" ")}</span>
        {end < words.length ? " " + words.slice(end).join(" ") : ""}
      </>
    );
  }

  const word = (w: string, i: number, grad: boolean) => (
    <span className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom">
      <motion.span
        className={`inline-block ${grad ? "gradient-text" : ""}`}
        initial={{ y: "112%" }}
        whileInView={{ y: 0 }}
        viewport={view}
        transition={{ duration: 0.65, delay: i * 0.07, ease }}
      >
        {w}
      </motion.span>
    </span>
  );

  const nodes = words.map((w, i) => {
    const inHl = i >= start && i < end;
    return (
      <Fragment key={i}>
        {i > 0 && !(variant === "marker" && i === start) && " "}
        {word(w, i, inHl && variant === "gradient")}
      </Fragment>
    );
  });

  if (start < 0 || variant === "gradient") return <>{nodes}</>;

  // marker variant: wrap the highlighted range in one span whose bar draws in after the words land
  return (
    <>
      {nodes.slice(0, start)}
      {start > 0 && " "}
      <motion.span
        className="marker [box-decoration-break:clone]"
        initial={{ backgroundSize: "0% 0.5em" }}
        whileInView={{ backgroundSize: "100% 0.5em" }}
        viewport={view}
        transition={{ duration: 0.7, delay: 0.35 + start * 0.07, ease }}
      >
        {nodes.slice(start, end)}
      </motion.span>
      {nodes.slice(end)}
    </>
  );
}
