import { apiConfig, buildApiUrl, resolveAssetUrl } from "@/config/api";

/**
 * Public Blog API Client for DevLooper Articles
 * Read-only client interacting with the workspace public article endpoints.
 */

export type ArticleAuthor = {
  name: string;
};

export type TechStack = {
  id: string;
  name: string;
  slug: string;
  createdAt?: string;
  updatedAt?: string;
  _count?: { articles: number };
};

export type ArticleTocItem = {
  id: string;
  title: string;
  level: 1 | 2 | 3 | 4;
};

export type RelatedArticle = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  heroImageUrl: string | null;
};

export type ArticleBlock =
  | {
      id: string;
      type: "heading";
      level: 1 | 2 | 3 | 4;
      text: string;
      tocLabel?: string;
    }
  | {
      id: string;
      type: "paragraph";
      html: string;
    }
  | {
      id: string;
      type: "code";
      language: string;
      code: string;
    }
  | {
      id: string;
      type: "image";
      url: string;
      alt: string;
      caption?: string;
      size?: "default" | "medium" | "small" | "original";
    };

export type ArticleSummary = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  heroImageUrl: string | null;
  language: string | null;
  authorName: string | null;
  status: "PUBLISHED";
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
  authors: ArticleAuthor[];
  techStacks: TechStack[];
  relatedArticles: RelatedArticle[];
  toc: ArticleTocItem[];
};

export type Article = ArticleSummary & {
  content: { blocks: ArticleBlock[] };
};

export function publicAssetUrl(path: string | null | undefined): string {
  return resolveAssetUrl(path);
}

async function apiGet<T>(path: string): Promise<T> {
  const url = buildApiUrl(path);

  const res = await fetch(url, {
    next: { revalidate: apiConfig.revalidateSeconds },
    signal: AbortSignal.timeout(apiConfig.timeoutMs),
  });

  if (!res.ok) {
    let errorMessage = `API request failed with status ${res.status}`;
    try {
      const errJson = await res.json();
      errorMessage = errJson.error || errorMessage;
    } catch {
      // non-JSON error
    }
    const error = new Error(errorMessage) as Error & { status: number };
    error.status = res.status;
    throw error;
  }

  const json = await res.json();
  if (!json.success) {
    const error = new Error(
      json.error || "Operation not successful",
    ) as Error & {
      status: number;
    };
    error.status = res.status;
    throw error;
  }

  return json.data as T;
}

export async function listArticles(params?: {
  techStack?: string;
  language?: string;
  q?: string;
}): Promise<ArticleSummary[]> {
  const searchParams = new URLSearchParams();
  if (params?.techStack) searchParams.set("techStack", params.techStack);
  if (params?.language) searchParams.set("language", params.language);
  if (params?.q) searchParams.set("q", params.q);

  const query = searchParams.toString();
  const endpoint = `${apiConfig.endpoints.articles}${query ? `?${query}` : ""}`;
  return apiGet<ArticleSummary[]>(endpoint);
}

export async function getArticle(slug: string): Promise<Article> {
  return apiGet<Article>(apiConfig.endpoints.articleBySlug(slug));
}

export async function listTechStacks(): Promise<TechStack[]> {
  return apiGet<TechStack[]>(apiConfig.endpoints.techStacks);
}
