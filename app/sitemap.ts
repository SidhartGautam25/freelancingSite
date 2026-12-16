import type { MetadataRoute } from "next";
import { listArticles } from "@/lib/blogApi";
import { siteConfig } from "@/config/site";

// Stable release baseline so static route lastModified doesn't churn on every crawl
const STATIC_LAST_MODIFIED = new Date("2026-12-17T00:00:00.000Z");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.url;

  let latestArticleDate = STATIC_LAST_MODIFIED;
  const articleRoutes: MetadataRoute.Sitemap = [];

  try {
    const articles = await listArticles();
    for (const article of articles) {
      const updated = article.updatedAt
        ? new Date(article.updatedAt)
        : article.publishedAt
          ? new Date(article.publishedAt)
          : STATIC_LAST_MODIFIED;

      if (updated > latestArticleDate) {
        latestArticleDate = updated;
      }

      articleRoutes.push({
        url: `${baseUrl}/blog/${article.slug}`,
        lastModified: updated,
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
  } catch (error) {
    console.error(
      "[Sitemap] Error fetching published articles for sitemap:",
      error,
    );
  }

  // Only real, canonical, indexable URLs (no #fragment URLs)
  const coreRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: latestArticleDate,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/packages`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: latestArticleDate,
      changeFrequency: "daily",
      priority: 0.9,
    },
  ];

  return [...coreRoutes, ...articleRoutes];
}
