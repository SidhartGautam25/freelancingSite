import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = siteConfig.url;

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Keep /_next/ crawlable so Googlebot can load CSS, JS, and images for full rendering.
      disallow: [
        "/admin/",
        "/api/",
        "/dashboard/",
        "/auth/",
        "/private/",
      ],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
