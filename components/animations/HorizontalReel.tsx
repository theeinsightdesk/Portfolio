"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Container } from "../layout/Container";

/** Must match the `.hs-*` media query in app/globals.css (pinned layout). */
const PIN_QUERY = "(min-width: 1024px) and (min-height: 780px) and (prefers-reduced-motion: no-preference)";

/**
 * Pinned horizontal scroll. On large, tall, motion-OK screens the section stays pinned while vertical scrolling
 * slides the row of cards sideways. Everywhere else (phones, short windows, reduced motion) the same markup is a plain
 * responsive grid — layout comes from CSS (.hs-* in globals.css), JS only supplies the sideways movement.
 */
export function HorizontalReel({ header, children }: { header: ReactNode; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLUListElement>(null);
  const [max, setMax] = useState(0);
  const [pinned, setPinned] = useState(false);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });

  useEffect(() => {
    const mq = window.matchMedia(PIN_QUERY);
    const measure = () => {
      setPinned(mq.matches);
      const el = row.current;
      const parent = el?.parentElement;
      if (!el || !parent) return;
      const cs = getComputedStyle(parent);
      const visible = parent.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      setMax(Math.max(0, el.scrollWidth - visible));
    };
    measure();
    mq.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    return () => {
      mq.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
    };
  }, [children]);

  // 0 → no movement in the fallback (grid) layout
  const x = useTransform(scrollYProgress, (p) => (pinned ? -p * max : 0));

  return (
    <div ref={track} className="hs-track">
      <div className="hs-sticky">
        {header}
        <Container className="hs-viewport">
          <motion.ul ref={row} style={{ x }} className="hs-row">
            {children}
          </motion.ul>
        </Container>
        <p aria-hidden className="hs-hint t-meta text-muted">Keep scrolling →</p>
      </div>
    </div>
  );
}
