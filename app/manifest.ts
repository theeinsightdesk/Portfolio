import type { MetadataRoute } from "next";
import { profile } from "@/data/profile";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: profile.brand,
    short_name: profile.brand,
    description: "Technical sessions and conversations on AI, ML and generative AI.",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#012d3b",
    icons: [{ src: "/icon.png", sizes: "256x256", type: "image/png" }],
  };
}
