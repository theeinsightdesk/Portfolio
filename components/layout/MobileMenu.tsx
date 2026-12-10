"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";

interface Item { id: string; label: string }

interface Props {
  open: boolean;
  items: Item[];
  active: string;
  onClose: () => void;
  id: string;
}

/** Full-width drop-down panel. Escape closes, scroll is locked, links close it. */
export function MobileMenu({ open, items, active, onClose, id }: Props) {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      onClose();
      // give focus back to the button that opened the menu
      document.querySelector<HTMLElement>("[aria-controls='" + id + "']")?.focus();
    };
    document.addEventListener("keydown", onKey);
    panel.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose, id]);

  return (
    <div
      id={id}
      ref={panel}
      // `inert` keeps the closed panel out of the tab order and a11y tree
      inert={!open}
      className={cn(
        "theme-dark fixed inset-x-0 top-16 bottom-0 z-[45] overflow-y-auto bg-canvas px-5 pb-10 pt-6 text-ink transition-[opacity,visibility] duration-300 md:hidden",
        open ? "visible opacity-100" : "invisible opacity-0",
      )}
    >
      <nav aria-label="Mobile">
        <ul>
          {items.map((item, i) => (
            <li key={item.id} className="border-b border-line">
              <a
                href={`#${item.id}`}
                onClick={onClose}
                aria-current={active === item.id ? "true" : undefined}
                className="flex min-h-16 items-baseline gap-4 font-display text-[2rem] font-semibold tracking-tight"
              >
                <span className="t-meta w-6 text-accent-ink">{String(i + 1).padStart(2, "0")}</span>
                <span className={active === item.id ? "text-accent-ink" : undefined}>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
