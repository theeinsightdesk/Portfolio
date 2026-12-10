import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

/**
 * Single-page site → one canonical URL. (Section anchors like /#about aren't separate pages, so they don't belong here;
 * they're exposed to crawlers through the on-page navigation and llms.txt.) Add entries here if you ever add routes.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      changeFrequency: "monthly",
      priority: 1,
      images: [`${siteUrl}/opengraph-image.png`, `${siteUrl}/images/logo.png`],
    },
  ];
}
