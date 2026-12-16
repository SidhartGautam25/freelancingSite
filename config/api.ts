/**
 * Centralized Environment-Aware API Configuration
 *
 * Works seamlessly in both development (`next dev`) and production (`next build` / `next start`).
 * By default, BOTH dev and prod call the production workspace API so local frontend development
 * works out of the box. To point to a local/dev backend later, set:
 *   NEXT_PUBLIC_API_TARGET=dev (or local)
 *   NEXT_PUBLIC_DEV_API_URL=http://localhost:3001
 */

export type ApiTarget = "prod" | "dev" | "local";

const PROD_API_URL =
  process.env.NEXT_PUBLIC_PROD_API_URL?.replace(/\/+$/, "") ||
  "https://workspace.devlooperstudio.com";

const DEV_API_URL =
  process.env.NEXT_PUBLIC_DEV_API_URL?.replace(/\/+$/, "") ||
  "http://localhost:3001";

const LOCAL_API_URL =
  process.env.NEXT_PUBLIC_LOCAL_API_URL?.replace(/\/+$/, "") ||
  "http://127.0.0.1:3001";

function resolveApiTarget(): ApiTarget {
  const raw = (process.env.NEXT_PUBLIC_API_TARGET || "prod").toLowerCase();
  if (raw === "dev" || raw === "local" || raw === "prod") {
    return raw;
  }
  return "prod";
}

function resolveBaseUrl(target: ApiTarget): string {
  const explicitOverride =
    process.env.NEXT_PUBLIC_BACKEND_API_URL?.replace(/\/+$/, "");
  if (explicitOverride) {
    return explicitOverride;
  }

  switch (target) {
    case "dev":
      return DEV_API_URL;
    case "local":
      return LOCAL_API_URL;
    case "prod":
    default:
      return PROD_API_URL;
  }
}

const target = resolveApiTarget();
const baseUrl = resolveBaseUrl(target);
const assetBaseUrl =
  process.env.NEXT_PUBLIC_ASSET_BASE_URL?.replace(/\/+$/, "") || baseUrl;

export const apiConfig = {
  nodeEnv: process.env.NODE_ENV || "development",
  isDevMode: process.env.NODE_ENV !== "production",
  target,
  baseUrl,
  assetBaseUrl,
  revalidateSeconds: process.env.NODE_ENV === "production" ? 60 : 15,
  timeoutMs: 10000,
  endpoints: {
    leads: "/api/leads",
    articles: "/api/public/articles",
    articleBySlug: (slug: string) =>
      `/api/public/articles/${encodeURIComponent(slug)}`,
    techStacks: "/api/public/tech-stacks",
    localRecentArticles: (limit: number) =>
      `/api/articles/recent?limit=${limit}`,
  },
} as const;

export function buildApiUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${apiConfig.baseUrl}${normalized}`;
}

export function resolveAssetUrl(path: string | null | undefined): string {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${apiConfig.assetBaseUrl}${normalized}`;
}
