"use client";

import Link from "next/link";
import { useRecentArticles } from "@/app/hooks/useRecentArticles";
import { ArticleSummary } from "@/lib/blogApi";
import BlogCard from "./BlogCard";
import { theme } from "@/theme/themeConfig";

interface RecentBlogSectionProps {
  initialArticles?: ArticleSummary[];
}

function ClientRecentBlogFallback() {
  const { articles, loading, error } = useRecentArticles(3);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="rounded-2xl brutal-surface p-6 flex flex-col justify-between h-[400px] animate-pulse"
          >
            <div>
              <div className="w-full aspect-[16/9] rounded-xl bg-[var(--bg-surface-alt)] border border-[var(--border-muted)] mb-5" />
              <div className="w-24 h-5 rounded-full bg-[var(--bg-surface-alt)] mb-3" />
              <div className="w-3/4 h-6 rounded bg-[var(--bg-surface-alt)] mb-3" />
              <div className="w-full h-4 rounded bg-[var(--bg-surface-alt)] mb-2" />
              <div className="w-2/3 h-4 rounded bg-[var(--bg-surface-alt)]" />
            </div>
            <div className="pt-4 border-t border-[var(--border-muted)] flex items-center justify-between">
              <div className="w-20 h-4 rounded bg-[var(--bg-surface-alt)]" />
              <div className="w-12 h-4 rounded bg-[var(--bg-surface-alt)]" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error && articles.length === 0) {
    return (
      <div className="text-center py-12 px-6 rounded-2xl brutal-surface max-w-lg mx-auto">
        <p className="text-[var(--text-secondary)] text-sm mb-5">
          Our latest articles are currently updating. Browse the complete
          publication archive.
        </p>
        <Link
          href="/blog"
          className="inline-flex px-6 py-3 rounded-xl bg-[var(--text-primary)] text-[var(--bg-surface)] font-bold text-xs brutal-btn"
        >
          Browse Blog Archive
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
      {articles.map((article) => (
        <BlogCard key={article.id} article={article} />
      ))}
    </div>
  );
}

export default function RecentBlogSection({
  initialArticles,
}: RecentBlogSectionProps) {
  const hasServerArticles =
    Array.isArray(initialArticles) && initialArticles.length > 0;

  return (
    <section
      id="blog-preview"
      className="relative py-24 px-4 sm:px-6 lg:px-8 z-10 overflow-hidden bg-[var(--bg-canvas)] border-b-2 border-[var(--border-ink)]"
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-65"
        style={theme.patterns.gridBoxes}
        aria-hidden
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider mb-4 bg-[var(--accent-warm-soft)] text-[var(--text-primary)] border-2 border-[var(--border-ink)] shadow-[var(--shadow-sm)]">
            {theme.sections.blog.badgeText}
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-[var(--text-primary)] tracking-tight">
            Latest From Our{" "}
            <span className="underline decoration-4 decoration-[var(--accent-cyan)] underline-offset-4">
              Engineering Blog
            </span>
          </h2>
          <p className="text-[var(--text-secondary)] max-w-2xl mx-auto text-base leading-relaxed">
            In-depth architectural blueprints, production optimization
            strategies, and real-world full-stack development insights.
          </p>
        </div>

        {/* Render server-fetched articles immediately for SEO & zero-waterfall performance */}
        {hasServerArticles ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {initialArticles.map((article) => (
              <BlogCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <ClientRecentBlogFallback />
        )}

        {/* Action Button */}
        <div className="mt-14 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-bold text-sm sm:text-base bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-surface-alt)] brutal-btn group cursor-pointer"
          >
            <span>View All Articles</span>
            <svg
              className="w-4 h-4 transition-transform group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
