"use client";

import Link from "next/link";
import { ArticleSummary, publicAssetUrl } from "@/lib/blogApi";

interface BlogCardProps {
  article: ArticleSummary;
}

export default function BlogCard({ article }: BlogCardProps) {
  const formatDate = (isoString: string | null) => {
    if (!isoString) return null;
    try {
      return new Date(isoString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch {
      return null;
    }
  };

  const dateStr = formatDate(article.publishedAt);

  return (
    <article className="group relative rounded-2xl brutal-card-interactive flex flex-col justify-between overflow-hidden">
      <div>
        {/* Hero Image or Clean Technical Fallback */}
        <Link
          href={`/blog/${article.slug}`}
          className="block relative aspect-[16/9] overflow-hidden bg-[var(--bg-surface-alt)] border-b-2 border-[var(--border-ink)]"
        >
          {article.heroImageUrl ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={publicAssetUrl(article.heroImageUrl)}
              alt={article.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-[var(--bg-surface-alt)] relative overflow-hidden">
              <div className="w-12 h-12 rounded-xl bg-[var(--accent-cyan-soft)] border-2 border-[var(--border-ink)] shadow-[var(--shadow-sm)] flex items-center justify-center text-[var(--text-primary)] mb-3">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                  />
                </svg>
              </div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                {article.language || "Technical Article"}
              </span>
            </div>
          )}
        </Link>

        {/* Content Area */}
        <div className="p-6">
          {article.techStacks && article.techStacks.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-3.5">
              {article.techStacks.map((stack) => (
                <span
                  key={stack.id}
                  className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-[var(--accent-cyan-soft)] border border-[var(--border-ink)] text-[var(--text-primary)]"
                >
                  {stack.name}
                </span>
              ))}
            </div>
          )}

          <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2.5 leading-snug group-hover:text-[var(--accent-primary)] transition-colors line-clamp-2">
            <Link href={`/blog/${article.slug}`}>{article.title}</Link>
          </h3>

          {article.excerpt && (
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-3 mb-2">
              {article.excerpt}
            </p>
          )}
        </div>
      </div>

      {/* Byline & Action Footer */}
      <div className="px-6 py-4 border-t border-[var(--border-muted)] flex items-center justify-between text-xs text-[var(--text-muted)]">
        <div>
          {article.authorName && (
            <span className="font-bold text-[var(--text-primary)] block">
              {article.authorName}
            </span>
          )}
          {dateStr && <span suppressHydrationWarning>{dateStr}</span>}
        </div>

        <Link
          href={`/blog/${article.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-primary)] group-hover:text-[var(--accent-primary-hover)] transition-colors"
        >
          <span>Read</span>
          <svg
            className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M14 5l7 7m0 0l-7 7m7-7H3"
            />
          </svg>
        </Link>
      </div>
    </article>
  );
}
