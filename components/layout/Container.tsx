import { cn } from "@/lib/utils";
import type { ComponentPropsWithoutRef } from "react";

/** Page-width wrapper: centred, capped width, responsive side padding (the one place to change page margins). */
export function Container({ className, ...rest }: ComponentPropsWithoutRef<"div">) {
  return <div className={cn("mx-auto w-full max-w-[1360px] px-5 sm:px-7 lg:px-10", className)} {...rest} />;
}
