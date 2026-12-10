"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Current year on the client; a static fallback during prerender (keeps the page cacheable). */
export function Year({ fallback = 2026 }: { fallback?: number }) {
  const year = useSyncExternalStore(subscribe, () => new Date().getFullYear(), () => fallback);
  return <>{year}</>;
}
