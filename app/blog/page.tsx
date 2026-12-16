import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import ContactFooter from "../components/ContactFooter";
import BlogFilterBar from "./components/BlogFilterBar";
import BlogCard from "../components/BlogCard";
import {
  listArticles,
  listTechStacks,
  ArticleSummary,
} from "@/lib/blogApi";
import { siteConfig } from "@/config/site";
import { theme } from "@/theme/themeConfig";

const siteUrl = siteConfig.url;

export const metadata: Metadata = {
  title: "Engineering Blog & Architecture Insights",
  description:
    "In-depth articles, production architecture blueprints, and modern engineering patterns for Next.js, TypeScript, cloud scalability, and high-performance applications.",
  alternates: {
    canonical: `${siteUrl}/blog`,
  },
  openGraph: {
    title: "Engineering Blog & Architecture Insights | devlooper studio",
    description:
      "In-depth articles, production blueprints, and modern engineering patterns from devlooper studio.",
    url: `${siteUrl}/blog`,
    type: "website",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "devlooper studio engineering blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Engineering Blog | devlooper studio",
    description:
      "Production blueprints, modern software engineering, and fullstack guides.",
    images: [siteConfig.ogImage],
  },
};

interface BlogIndexProps {
  searchParams: Promise<{
    techStack?: string;
    language?: string;
    q?: string;
    query?: string;
  }>;
}

export default async function BlogPage({ searchParams }: BlogIndexProps) {
  const resolvedParams = await searchParams;
  const activeTechStack = resolvedParams.techStack;
  const activeLanguage = resolvedParams.language;
  const activeQuery = resolvedParams.q || resolvedParams.query;

  let articles: ArticleSummary[] = [];
  let techStacks: { id: string; name: string; slug: string }[] = [];

  try {
    const [fetchedArticles, fetchedStacks] = await Promise.all([
      listArticles({
        techStack: activeTechStack,
        language: activeLanguage,
        q: activeQuery,
      }),
      listTechStacks(),
    ]);
    articles = fetchedArticles || [];
    techStacks = fetchedStacks || [];
  } catch (err) {
    console.error("[BlogPage] Error fetching articles or tech stacks:", err);
  }

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-32 pb-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden border-b-2 border-[var(--border-ink)]">
        <div
          className="absolute inset-0 pointer-events-none opacity-65"
          style={theme.patterns.gridBoxes}
          aria-hidden
        />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider mb-4 border-2 border-[var(--border-ink)] shadow-[var(--shadow-sm)] bg-[var(--accent-cyan-soft)] text-[#0e7490]">
              DevLooper Engineering Publication
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[var(--text-primary)] mb-5 leading-tight">
              Engineering Blueprints &amp;{" "}
              <span className="brutal-highlight">Architecture Guides</span>
            </h1>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              Technical deep dives, production engineering insights, and
              practical architecture guides authored by our studio engineering
              team.
            </p>
          </div>

          {/* Search & Filter Bar */}
          <BlogFilterBar
            techStacks={techStacks}
            activeTechStack={activeTechStack}
            activeQuery={activeQuery}
          />

          {/* Active Filter Indicators */}
          {(activeTechStack || activeQuery) && (
            <div className="flex items-center justify-between gap-4 mb-8 pb-4 border-b-2 border-[var(--border-ink)] text-sm text-[var(--text-secondary)]">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-semibold">Showing results for:</span>
                {activeTechStack && (
                  <span className="px-3 py-1 rounded-full bg-[var(--accent-cyan-soft)] border border-[var(--border-ink)] text-[var(--text-primary)] text-xs font-mono font-bold">
                    Topic: {activeTechStack}
                  </span>
                )}
                {activeQuery && (
                  <span className="px-3 py-1 rounded-full bg-[var(--accent-warm-soft)] border border-[var(--border-ink)] text-[var(--text-primary)] text-xs font-mono font-bold">
                    &ldquo;{activeQuery}&rdquo;
                  </span>
                )}
              </div>
              <Link
                href="/blog"
                className="text-xs font-bold text-[var(--accent-primary)] hover:text-[var(--accent-primary-hover)] transition-colors whitespace-nowrap"
              >
                Clear Filters &times;
              </Link>
            </div>
          )}

          {/* Articles Grid or Empty State */}
          {articles.length === 0 ? (
            <div className="py-16 text-center rounded-2xl brutal-surface max-w-xl mx-auto p-8">
              <div className="w-16 h-16 rounded-2xl bg-[var(--accent-cyan-soft)] border-2 border-[var(--border-ink)] shadow-[var(--shadow-sm)] text-[var(--text-primary)] flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                    d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
                  />
                </svg>
              </div>
              <h2 className="text-xl font-extrabold text-[var(--text-primary)] mb-2">
                No Articles Found
              </h2>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
                {activeTechStack || activeQuery
                  ? "We couldn't find any articles matching your search filters. Try clearing your filters or exploring another topic."
                  : "New engineering case studies and technical articles are currently being prepared. Check back soon!"}
              </p>
              {(activeTechStack || activeQuery) && (
                <Link
                  href="/blog"
                  className="inline-flex px-6 py-2.5 rounded-xl bg-[var(--text-primary)] text-[var(--bg-surface)] font-bold text-xs brutal-btn"
                >
                  View All Articles
                </Link>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {articles.map((article) => (
                <BlogCard key={article.id} article={article} />
              ))}
            </div>
          )}
        </div>
      </main>

      <ContactFooter />
    </div>
  );
}
