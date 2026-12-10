import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Page not found",
  description: `The page you were looking for doesn't exist. ${profile.brand} lives on a single page — head back home to explore sessions and testimonials.`,
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main id="main" className="theme-dark dots flex min-h-screen flex-col items-center justify-center bg-canvas px-6 text-center text-ink">
      <p className="t-meta mb-4 rounded-full border-2 border-[var(--c-border)] px-3 py-1">Error 404</p>
      <h1 className="t-h2">This page doesn&apos;t exist.</h1>
      <p className="t-lead mt-4 max-w-md text-muted">The link may be broken, or the page may have moved. {profile.brand} lives on a single page.</p>
      <Link
        href="/"
        className="t-button mt-8 inline-flex min-h-12 items-center rounded-full border-2 border-[var(--c-border)] bg-accent px-6 text-on-accent shadow-[3px_3px_0_0_var(--c-border)] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_var(--c-border)]"
      >
        Back to home
      </Link>
    </main>
  );
}
