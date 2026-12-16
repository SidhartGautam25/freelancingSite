import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import ContactFooter from "../../components/ContactFooter";
import TableOfContents from "../components/TableOfContents";
import ArticleBody from "../components/ArticleBody";
import {
  getArticle,
  listArticles,
  publicAssetUrl,
  Article,
} from "@/lib/blogApi";
import { siteConfig } from "@/config/site";

const siteUrl = siteConfig.url;

interface ArticlePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  try {
    const articles = await listArticles();
    return articles.map((article) => ({
      slug: article.slug,
    }));
  } catch (error) {
    console.error("[generateStaticParams] Error fetching articles:", error);
    return [];
  }
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const article = await getArticle(slug);
    const ogImage = article.heroImageUrl
      ? publicAssetUrl(article.heroImageUrl)
      : `${siteUrl}${siteConfig.ogImage}`;

    return {
      title: `${article.title}`,
      description:
        article.excerpt ||
        `Read ${article.title} on devlooper studio engineering publication.`,
      alternates: {
        canonical: `${siteUrl}/blog/${article.slug}`,
      },
      openGraph: {
        title: `${article.title} | devlooper studio`,
        description:
          article.excerpt ||
          "Read this engineering guide on devlooper studio publication.",
        url: `${siteUrl}/blog/${article.slug}`,
        type: "article",
        publishedTime: article.publishedAt || undefined,
        modifiedTime: article.updatedAt || undefined,
        authors: article.authors?.map((a) => a.name) || [
          article.authorName || siteConfig.name,
        ],
        images: [
          {
            url: ogImage,
            width: 1200,
            height: 630,
            alt: article.title,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: article.title,
        description: article.excerpt || undefined,
        images: [ogImage],
      },
    };
  } catch {
    return {
      title: "Article Not Found",
      description: "The requested engineering article could not be found.",
    };
  }
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  const { slug } = await params;

  let article: Article;
  try {
    article = await getArticle(slug);
  } catch (error) {
    console.error(
      `[ArticleDetailPage] Error fetching article "${slug}":`,
      error,
    );
    notFound();
  }

  const authorDisplay =
    article.authors && article.authors.length > 0
      ? article.authors.map((a) => a.name).join(", ")
      : article.authorName || "DevLooper Engineering";

  const formatLocalDate = (isoString: string | null) => {
    if (!isoString) return null;
    try {
      return new Date(isoString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    } catch {
      return null;
    }
  };

  const updatedDate =
    article.updatedAt && article.updatedAt !== article.publishedAt
      ? formatLocalDate(article.updatedAt)
      : null;

  const jsonLdArticle = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt || article.title,
    image: article.heroImageUrl
      ? publicAssetUrl(article.heroImageUrl)
      : `${siteUrl}${siteConfig.ogImage}`,
    datePublished: article.publishedAt || article.createdAt,
    dateModified: article.updatedAt || article.createdAt,
    author: {
      "@type": "Person",
      name: authorDisplay,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}${siteConfig.brandLogo}`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteUrl}/blog/${article.slug}`,
    },
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] flex flex-col">
      <script
        id="article-blog-posting-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLdArticle),
        }}
      />

      <Navbar />

      <main className="flex-1 pb-24 relative border-b-2 border-[var(--border-ink)]">
        {/* Hero Image */}
        {article.heroImageUrl ? (
          <div className="relative w-full bg-[var(--bg-surface-alt)] border-b-2 border-[var(--border-ink)] overflow-hidden pt-16 sm:pt-20">
            <div className="relative w-full h-[300px] sm:h-[400px] md:h-[480px] lg:h-[540px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={publicAssetUrl(article.heroImageUrl)}
                alt={article.title}
                className="w-full h-full object-cover object-center"
                loading="eager"
              />
            </div>
          </div>
        ) : (
          <div className="pt-24" />
        )}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] xl:grid-cols-[300px_1fr] gap-10 lg:gap-14 xl:gap-16 items-start">
            {/* Left Sticky Sidebar */}
            <aside className="hidden lg:block sticky top-24 self-start space-y-6 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2 z-20">
              <TableOfContents toc={article.toc || []} />

              <div className="p-5 rounded-2xl brutal-surface-sm text-xs space-y-3">
                <span className="font-mono font-bold text-[var(--text-primary)] block uppercase tracking-wider">
                  Navigation
                </span>
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-1.5 text-[var(--accent-primary)] hover:text-[var(--accent-primary-hover)] transition-colors font-bold"
                >
                  &larr; Back to all articles
                </Link>
              </div>
            </aside>

            {/* Right Article Column */}
            <article className="min-w-0">
              {/* Breadcrumb */}
              <nav
                aria-label="Breadcrumb"
                className="mb-6 flex items-center gap-2 text-xs font-mono text-[var(--text-muted)]"
              >
                <Link
                  href="/"
                  className="hover:text-[var(--text-primary)] transition-colors font-bold"
                >
                  Home
                </Link>
                <span>/</span>
                <Link
                  href="/blog"
                  className="hover:text-[var(--text-primary)] transition-colors font-bold"
                >
                  Blog
                </Link>
                <span>/</span>
                <span className="text-[var(--text-secondary)] truncate max-w-xs sm:max-w-md">
                  {article.title}
                </span>
              </nav>

              {/* Header */}
              <header className="mb-10">
                {article.techStacks && article.techStacks.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {article.techStacks.map((stack) => (
                      <Link
                        key={stack.id}
                        href={`/blog?techStack=${encodeURIComponent(stack.slug)}`}
                        className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[var(--accent-cyan-soft)] border border-[var(--border-ink)] text-[var(--text-primary)] hover:bg-[var(--accent-warm-soft)] transition-colors"
                      >
                        {stack.name}
                      </Link>
                    ))}
                  </div>
                )}

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[var(--text-primary)] mb-5 leading-[1.15]">
                  {article.title}
                </h1>

                {article.excerpt && (
                  <p className="text-lg sm:text-xl text-[var(--text-secondary)] leading-relaxed mb-6 font-normal">
                    {article.excerpt}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs sm:text-sm text-[var(--text-secondary)] pt-4 border-t-2 border-[var(--border-ink)]">
                  <div className="flex items-center gap-2 text-[var(--text-primary)] font-bold">
                    <span className="w-7 h-7 rounded-lg bg-[var(--accent-warm-soft)] text-[var(--text-primary)] flex items-center justify-center font-bold text-xs border-2 border-[var(--border-ink)]">
                      {authorDisplay.charAt(0).toUpperCase()}
                    </span>
                    <span>{authorDisplay}</span>
                  </div>

                  {article.language && (
                    <span className="px-2.5 py-0.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-ink)] text-[var(--text-primary)] text-xs font-mono font-bold">
                      {article.language}
                    </span>
                  )}

                  {updatedDate && (
                    <span className="text-[var(--text-muted)]">
                      • Updated {updatedDate}
                    </span>
                  )}
                </div>
              </header>

              {/* Mobile TOC */}
              {article.toc && article.toc.length > 0 && (
                <div className="block lg:hidden mb-10">
                  <TableOfContents toc={article.toc} />
                </div>
              )}

              {/* Body */}
              <ArticleBody blocks={article.content?.blocks || []} />

              {/* End CTA */}
              <div className="mt-16 p-7 rounded-2xl brutal-surface flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div>
                  <h3 className="text-lg font-extrabold text-[var(--text-primary)] mb-1">
                    Have questions about this architecture?
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)]">
                    Our engineering studio builds and deploys scalable
                    production platforms.
                  </p>
                </div>
                <Link
                  href="/#contact"
                  className="px-6 py-3 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[var(--accent-primary-text)] font-bold text-sm brutal-btn whitespace-nowrap"
                >
                  Talk to Engineers &rarr;
                </Link>
              </div>
            </article>
          </div>

          {/* Related Articles */}
          {article.relatedArticles && article.relatedArticles.length > 0 && (
            <section className="mt-20 pt-14 border-t-2 border-[var(--border-ink)]">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <span className="text-xs font-mono uppercase font-bold text-[var(--accent-primary)] tracking-wider block mb-1">
                    Keep Reading
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
                    Related Engineering Articles
                  </h2>
                </div>
                <Link
                  href="/blog"
                  className="text-xs sm:text-sm font-bold text-[var(--accent-primary)] hover:text-[var(--accent-primary-hover)] transition-colors"
                >
                  View All &rarr;
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {article.relatedArticles.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/blog/${rel.slug}`}
                    className="group rounded-2xl brutal-card-interactive p-5 flex flex-col justify-between"
                  >
                    <div>
                      {rel.heroImageUrl && (
                        <div className="relative aspect-[16/9] rounded-xl overflow-hidden mb-4 border border-[var(--border-ink)] bg-[var(--bg-surface-alt)]">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={publicAssetUrl(rel.heroImageUrl)}
                            alt={rel.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            loading="lazy"
                          />
                        </div>
                      )}
                      <h3 className="font-bold text-[var(--text-primary)] text-base leading-snug group-hover:text-[var(--accent-primary)] transition-colors line-clamp-2 mb-2">
                        {rel.title}
                      </h3>
                      {rel.excerpt && (
                        <p className="text-xs text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                          {rel.excerpt}
                        </p>
                      )}
                    </div>

                    <div className="mt-4 pt-3 border-t border-[var(--border-muted)] flex items-center justify-between text-xs text-[var(--accent-primary)] font-bold">
                      <span>Read article</span>
                      <svg
                        className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform"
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
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <ContactFooter />
    </div>
  );
}
