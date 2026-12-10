"use client";

/** Route error boundary. Shows no technical details to visitors; offers a retry. */
export default function RouteError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main" className="theme-dark dots flex min-h-screen flex-col items-center justify-center bg-canvas px-6 text-center text-ink">
      <p className="t-meta mb-4 rounded-full border-2 border-[var(--c-border)] px-3 py-1">Something went wrong</p>
      <h1 className="t-h2">We hit a snag.</h1>
      <p className="t-lead mt-4 max-w-md text-muted">An unexpected error occurred. Please try again — if it keeps happening, come back in a little while.</p>
      <button
        type="button"
        onClick={reset}
        className="t-button mt-8 inline-flex min-h-12 items-center rounded-full border-2 border-[var(--c-border)] bg-accent px-6 text-on-accent shadow-[3px_3px_0_0_var(--c-border)] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_var(--c-border)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
      >
        Try again
      </button>
    </main>
  );
}
