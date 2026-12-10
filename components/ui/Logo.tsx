import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import Image from "next/image";

/** The Insight Desk logo (transparent PNG, cropped tight). Height drives the size. */
export function Logo({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/images/logo.png"
      alt={profile.brand}
      width={1115}
      height={435}
      priority={priority}
      sizes="200px"
      className={cn("w-auto", className)}
    />
  );
}
