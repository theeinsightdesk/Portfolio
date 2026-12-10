"use client";

import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

interface Item { id: string; label: string }

/** Fixed side navigator (large screens): shows which section you're in and jumps to any section. */
export function SectionDots({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "home");

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label="Page sections" className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 xl:block">
      <ul className="flex flex-col items-center gap-3">
        {items.map((i) => {
          const on = active === i.id;
          return (
            <li key={i.id}>
              <a
                href={`#${i.id}`}
                aria-label={i.label}
                aria-current={on ? "true" : undefined}
                className="group relative flex size-6 items-center justify-center"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute right-8 whitespace-nowrap rounded-md bg-brand-navy px-2.5 py-1 text-xs font-semibold text-white opacity-0 shadow-[0_4px_0_0_#3ef7e9] transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  {i.label}
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "block rounded-full border-2 border-brand-navy transition-all duration-300 group-hover:scale-125",
                    on ? "size-4 bg-brand-cyan shadow-[0_0_0_2px_#ffffff]" : "size-3 bg-white",
                  )}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
