import type { MetadataRoute } from "next";
import { SITE } from "@/app/sitemap";

// Private and per-person pages stay out of search results.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/home", "/profiles", "/reading", "/today/", "/compatibility/", "/auth", "/c/"] },
    sitemap: `${SITE}/sitemap.xml`,
  };
}
