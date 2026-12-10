import { Logo } from "@/components/ui/Logo";
import { profile } from "@/data/profile";

/** Route-level loading UI (shown while a route streams in). Branded, light, and announced to screen readers. */
export default function Loading() {
  return (
    <main
      id="main"
      role="status"
      aria-live="polite"
      className="theme-dark dots flex min-h-screen flex-col items-center justify-center gap-8 bg-canvas px-6 text-ink"
    >
      <h1 className="sr-only">Loading {profile.brand}</h1>
      <div className="animate-float">
        <Logo priority className="h-16 sm:h-20" />
      </div>
      <div aria-hidden className="h-2.5 w-48 overflow-hidden rounded-full border-2 border-white">
        <div className="animate-[loading-bar_1.2s_ease-in-out_infinite] h-full w-1/3 rounded-full bg-accent" />
      </div>
      <p className="t-meta text-muted">Loading…</p>
    </main>
  );
}
