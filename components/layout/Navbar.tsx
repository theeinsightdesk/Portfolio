"use client";

import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Logo } from "../ui/Logo";
import { Container } from "./Container";
import { MobileMenu } from "./MobileMenu";

interface Item { id: string; label: string }

export function Navbar({ brand, items }: { brand: string; items: Item[] }) {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  // Border/background once the page has scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section = the one crossing the middle band of the viewport
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  // Close the mobile menu if the viewport grows past the breakpoint
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const h = () => mq.matches && setOpen(false);
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, []);

  return (
    <>
    <header
      className={cn(
        "theme-dark fixed inset-x-0 top-0 z-50 border-b-2 border-accent bg-canvas text-ink transition-shadow duration-300",
        scrolled && "shadow-[0_4px_0_0_rgb(1_45_59/0.18)]",
      )}
    >
      <Container className="flex h-16 items-center justify-between">
        <a href="#home" onClick={close} aria-label={`${brand} — home`} className="inline-flex items-center">
          <Logo priority className="h-10" />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          <ul className="flex items-center">
            {items.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "t-nav relative inline-flex min-h-11 items-center px-3 transition-colors hover:text-accent-ink",
                      isActive ? "text-ink" : "text-muted",
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden
                      className={cn(
                        "absolute inset-x-3 bottom-2 h-0.5 origin-left rounded bg-accent transition-transform duration-300",
                        isActive ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href="#contact"
            className="t-nav ml-3 inline-flex min-h-10 items-center rounded-full border-2 border-[var(--c-border)] bg-accent px-4 text-on-accent shadow-[2px_2px_0_0_var(--c-border)] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_var(--c-border)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          >
            Let&apos;s talk
          </a>
        </nav>

        <button
          type="button"
          className="-mr-2 inline-flex size-11 items-center justify-center rounded-full md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
        </button>
      </Container>
    </header>
    {/* Sibling, not child: header's backdrop-filter would otherwise become the containing block of this fixed panel */}
    <MobileMenu id="mobile-menu" open={open} items={items} active={active} onClose={close} />
    </>
  );
}
