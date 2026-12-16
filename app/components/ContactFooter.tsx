"use client";

import Link from "next/link";
import Image from "next/image";
import { useInquiryModal } from "@/app/context/InquiryModalContext";
import { siteConfig } from "@/config/site";

export default function ContactFooter() {
  const { openInquiryModal } = useInquiryModal();

  return (
    <footer
      id="contact"
      className="relative pb-12 px-4 sm:px-6 lg:px-8 bg-[var(--bg-canvas)] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto pt-20 pb-8">
        {/* Call-to-Action Banner Card */}
        <div className="brutal-surface rounded-2xl p-8 sm:p-12 md:p-14 mb-16 bg-[var(--bg-surface)] flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-[var(--accent-warm-soft)] border-2 border-[var(--border-ink)] text-[var(--text-primary)] mb-4">
              Start a Conversation
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[var(--text-primary)] mb-3 tracking-tight leading-tight">
              Ready to build something{" "}
              <span className="brutal-highlight">impactful?</span>
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              From concept to scalable production deployment — we are ready to
              partner with you. Let&apos;s discuss your vision and delivery
              timeline.
            </p>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() =>
                openInquiryModal({ sourceComponent: "footer-banner" })
              }
              className="inline-flex items-center gap-2.5 bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[var(--accent-primary-text)] px-8 py-4 rounded-xl font-bold text-base brutal-btn cursor-pointer"
            >
              <span>Get in touch</span>
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Footer Navigation & Credits */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10 text-sm text-[var(--text-secondary)] border-b-2 border-[var(--border-ink)] pb-10">
          <div className="md:col-span-2">
            <Link
              href="/"
              className="text-xl font-bold tracking-tight text-[var(--text-primary)] flex items-center gap-3 mb-3 group"
            >
              <div className="relative w-9 h-9 rounded-xl overflow-hidden flex items-center justify-center bg-[#010818] border-2 border-[var(--border-ink)] shadow-[var(--shadow-sm)] shrink-0">
                <Image
                  src={siteConfig.logoIcon}
                  alt={`${siteConfig.name} logo`}
                  width={36}
                  height={36}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-[family-name:var(--font-display)] font-bold tracking-tight">
                <span>{siteConfig.brandLeft}</span>{" "}
                <span className="font-semibold text-[var(--text-secondary)]">
                  {siteConfig.brandRight}
                </span>
              </span>
            </Link>
            <p className="text-[var(--text-secondary)] text-xs sm:text-sm max-w-sm leading-relaxed mb-4">
              High-end bespoke web engineering, cross-platform apps, and custom
              enterprise software for modern businesses.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-mint-soft)] border border-[var(--border-ink)] text-xs text-[var(--text-primary)] font-mono font-bold">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-emerald)]" />
              {siteConfig.availabilityLabel}
            </div>
          </div>

          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-[var(--text-primary)] font-bold mb-3">
              Quick Links
            </p>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link
                  href="/#services"
                  className="hover:text-[var(--accent-primary)] font-medium transition-colors"
                >
                  Core Expertise
                </Link>
              </li>
              <li>
                <Link
                  href="/#tech-stack"
                  className="hover:text-[var(--accent-primary)] font-medium transition-colors"
                >
                  Tech Stack
                </Link>
              </li>
              <li>
                <Link
                  href="/packages"
                  className="hover:text-[var(--accent-primary)] font-medium transition-colors"
                >
                  Packages &amp; Pricing
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="hover:text-[var(--accent-primary)] font-medium transition-colors"
                >
                  Engineering Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/#work"
                  className="hover:text-[var(--accent-primary)] font-medium transition-colors"
                >
                  Featured Case Studies
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-[var(--text-primary)] font-bold mb-3">
              Direct Contact
            </p>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-[var(--accent-primary)] font-medium transition-colors"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <span className="text-[var(--text-muted)]">
                  {siteConfig.location}
                </span>
              </li>
              {siteConfig.socialLinks.length > 0 && (
                <li className="pt-2 flex gap-4 font-semibold">
                  {siteConfig.socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[var(--accent-primary)] transition-colors"
                    >
                      {social.label}
                    </a>
                  ))}
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center text-xs text-[var(--text-muted)] gap-4">
          <div suppressHydrationWarning>
            &copy; {new Date().getFullYear()} {siteConfig.shortName}. All rights
            reserved.
          </div>
          <div className="font-mono">
            Engineered with Next.js, TypeScript &amp; Tailwind CSS
          </div>
        </div>
      </div>
    </footer>
  );
}
