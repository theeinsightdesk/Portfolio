import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

/** Everything public is crawlable (search + AI answer engines). Nothing private exists to hide. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
