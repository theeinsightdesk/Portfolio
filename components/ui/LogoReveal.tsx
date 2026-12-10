"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Hero logo reveal: the 10 s particle-trail animation (public/video/logo-reveal.mp4) loops forever, muted and inline.
 * Decorative — the brand name is in the headline, nav and footer.
 *
 * - It always shows the full 16:9 frame (never cropped), so the logo is fully visible at any window size.
 * - `.video-fade` melts its edges into the navy hero behind it (top/bottom always, left on wide screens).
 * - A soft patch matched to the video's background colour covers the generator's corner sparkle.
 * - Plays at SPEED× (see below) so each loop is shorter and punchier.
 * - Reduced motion: shows the still poster and never plays.
 */

/** Playback speed of the clip (1 = original 10 s loop; 1.75 ≈ 5.7 s). */
const SPEED = 1.75;

export function LogoReveal({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const video = useRef<HTMLVideoElement>(null);

  // React has no playbackRate attribute, so set it on the element (also as the default, which survives loop restarts)
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const apply = () => {
      v.defaultPlaybackRate = SPEED;
      v.playbackRate = SPEED;
    };
    apply();
    v.addEventListener("loadedmetadata", apply);
    v.addEventListener("play", apply);
    return () => {
      v.removeEventListener("loadedmetadata", apply);
      v.removeEventListener("play", apply);
    };
  }, []);

  return (
    <div aria-hidden className={cn("relative flex items-center", className)}>
      <div className="video-fade relative aspect-video w-full">
        <video
          ref={video}
          className="size-full object-cover"
          src="/video/logo-reveal.mp4"
          poster="/video/logo-reveal-poster.jpg"
          muted
          loop
          playsInline
          autoPlay={!reduce}
          preload="auto"
          disablePictureInPicture
          tabIndex={-1}
        />
        {/* hides the corner sparkle watermark (centre ≈ 90.6% / 83% of the frame) */}
        <span className="pointer-events-none absolute left-[85.4%] top-[74%] h-[18%] w-[10.4%] bg-[radial-gradient(closest-side,#062f37_55%,transparent)]" />
      </div>
    </div>
  );
}
