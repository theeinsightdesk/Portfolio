"use client";

import { motion, useReducedMotion } from "motion/react";
import { Fragment } from "react";
import { cn } from "@/lib/utils";

interface Props {
  lines: string[];
  /** Give the last line the accent treatment (cyan letters, white wave, neon glow). */
  accentLast?: boolean;
}

/**
 * Hero headline, letter by letter:
 *  1. entrance — every letter springs up from a mask with a short stagger;
 *  2. idle — a colour wave travels through the letters on a loop (see .hl-* in globals.css);
 *  3. hover — a letter lifts, tilts and lights up under the cursor.
 * Real text stays in the DOM for crawlers; the h1 carries an aria-label and the letters are hidden from assistive tech
 * so screen readers hear one clean sentence. A trailing "." is tinted with the accent.
 */
export function TextReveal({ lines, accentLast }: Props) {
  const reduce = useReducedMotion();
  let order = 0; // running letter index across lines → one continuous stagger

  return (
    <>
      {lines.map((line, li) => {
        const hasDot = line.endsWith(".");
        const text = hasDot ? line.slice(0, -1) : line;
        const isAccent = !!accentLast && li === lines.length - 1;
        return (
          <Fragment key={line}>
            {li > 0 && " "}
            <span aria-hidden className={cn("hl-word block overflow-hidden pb-[0.1em] pt-[0.12em] -mb-[0.1em] -mt-[0.12em]", `hl-line-${li + 1}`)}>
              {[...text].map((ch, ci) => {
                const delay = 0.08 + order++ * 0.035;
                return (
                  <motion.span
                    key={ci}
                    className="inline-block"
                    initial={reduce ? false : { y: "115%", rotate: 8 }}
                    animate={{ y: 0, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 140, damping: 16, delay }}
                  >
                    <span className={cn("hl-letter", isAccent && "hl-letter-accent")}>{ch}</span>
                  </motion.span>
                );
              })}
              {hasDot && (
                <motion.span
                  className="inline-block"
                  initial={reduce ? false : { y: "115%" }}
                  animate={{ y: 0 }}
                  transition={{ type: "spring", stiffness: 140, damping: 16, delay: 0.08 + order++ * 0.035 }}
                >
                  <span className="text-accent [-webkit-text-stroke:0.035em_var(--c-ink)] [paint-order:stroke_fill]">.</span>
                </motion.span>
              )}
            </span>
          </Fragment>
        );
      })}
    </>
  );
}
