"use client";

import Link from "next/link";
import { useInquiryModal } from "@/app/context/InquiryModalContext";
import { theme } from "@/theme/themeConfig";

const highlightCards = [
  {
    id: "web-dev",
    title: "Web Development",
    subtitle: "Fast, modern web applications",
    iconBg: "bg-[var(--accent-cyan-soft)]",
    icon: (
      <svg
        className="w-5 h-5 text-[var(--text-primary)]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
  },
  {
    id: "mobile-dev",
    title: "Mobile App Development",
    subtitle: "Native iOS & Android apps",
    iconBg: "bg-[var(--accent-violet-soft)]",
    icon: (
      <svg
        className="w-5 h-5 text-[var(--text-primary)]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
        />
      </svg>
    ),
  },
  {
    id: "custom-software",
    title: "Custom Software",
    subtitle: "Tailored enterprise solutions",
    iconBg: "bg-[var(--accent-warm-soft)]",
    icon: (
      <svg
        className="w-5 h-5 text-[var(--text-primary)]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
        />
      </svg>
    ),
  },
  {
    id: "cloud-devops",
    title: "Cloud & DevOps",
    subtitle: "Scale, secure, and monitor",
    iconBg: "bg-[var(--accent-mint-soft)]",
    icon: (
      <svg
        className="w-5 h-5 text-[var(--text-primary)]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"
        />
      </svg>
    ),
  },
];

const architectureModules = [
  {
    title: "Web Platform • Next.js",
    detail: "SSR, App Router & Edge Caching",
    status: "ACTIVE",
    badgeClass: "bg-[var(--accent-cyan-soft)] text-[#0e7490]",
  },
  {
    title: "Mobile App • iOS & Android",
    detail: "60fps Native & Cross-Platform",
    status: "STABLE",
    badgeClass: "bg-[var(--accent-violet-soft)] text-[#5b21b6]",
  },
  {
    title: "Cloud & DevOps • CI/CD",
    detail: "Zero-Downtime Automated Releases",
    status: "99.99%",
    badgeClass: "bg-[var(--accent-mint-soft)] text-[#065f46]",
  },
];

const brandLogos = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Python",
  "AWS",
  "Docker",
];

export default function HeroSection() {
  const { openInquiryModal } = useInquiryModal();

  return (
    <section className="relative w-full pt-28 pb-14 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[var(--bg-canvas)] border-b-2 border-[var(--border-ink)]">
      {/* Subtle Architectural Grid Pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={theme.patterns.gridBoxes}
        aria-hidden
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Main Two-Column Executive Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pt-4 pb-12 sm:pb-16">
          {/* Left Copy Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--bg-surface)] border-2 border-[var(--border-ink)] shadow-[var(--shadow-sm)] text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider text-[var(--text-primary)] mb-6">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-emerald)] border border-[var(--border-ink)]" />
              <span>{theme.sections.hero.badgeText}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-extrabold tracking-tight leading-[1.08] text-[var(--text-primary)] mb-6">
              <span className="block">
                Build <span className="text-[var(--text-muted)] font-normal">•</span>{" "}
                Develop{" "}
                <span className="text-[var(--text-muted)] font-normal">•</span> Scale
              </span>
              <span className="block mt-2">
                Your <span className="brutal-highlight">Ideas</span> with Us
              </span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-[var(--text-secondary)] mb-8 leading-relaxed max-w-2xl">
              We design, build, and deploy high-performance web applications,
              mobile apps, and custom software solutions that help businesses
              scale and innovate.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  openInquiryModal({ sourceComponent: "hero-cta" })
                }
                className="px-7 py-3.5 rounded-xl font-bold text-sm sm:text-base bg-[var(--text-primary)] text-[var(--bg-surface)] hover:bg-[#1e293b] brutal-btn flex items-center gap-2.5 group cursor-pointer"
              >
                <span>Start Your Project</span>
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
              </button>

              <Link
                href="/#work"
                className="px-7 py-3.5 rounded-xl font-bold text-sm sm:text-base bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-surface-alt)] brutal-btn"
              >
                Explore Our Work
              </Link>
            </div>
          </div>

          {/* Right System Architecture Card */}
          <div className="lg:col-span-5">
            <div className="brutal-surface rounded-2xl p-5 sm:p-6">
              {/* Window Top Bar */}
              <div className="flex items-center justify-between pb-4 mb-5 border-b-2 border-[var(--border-ink)]">
                <span className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                  SYSTEM ARCHITECTURE // LIVE
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-cyan)] border border-[var(--border-ink)]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-emerald)] border border-[var(--border-ink)]" />
                </div>
              </div>

              {/* Modules List */}
              <div className="space-y-3.5">
                {architectureModules.map((mod) => (
                  <div
                    key={mod.title}
                    className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[var(--bg-canvas)] border-2 border-[var(--border-ink)]"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[var(--text-primary)] truncate">
                        {mod.title}
                      </p>
                      <p className="text-xs text-[var(--text-muted)] truncate mt-0.5">
                        {mod.detail}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 px-2.5 py-1 rounded-full border-2 border-[var(--border-ink)] font-mono text-[10px] font-bold tracking-wider ${mod.badgeClass}`}
                    >
                      {mod.status}
                    </span>
                  </div>
                ))}
              </div>

              {/* Bottom Micro Footer */}
              <div className="mt-5 pt-4 border-t border-[var(--border-muted)] flex items-center justify-between text-xs text-[var(--text-muted)] font-mono">
                <span>Full-Cycle Engineering</span>
                <span className="font-bold text-[var(--text-primary)]">
                  Web • Mobile • Cloud
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Card Capabilities Strip */}
        <div className="brutal-surface rounded-2xl overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y-2 sm:divide-y-0 sm:divide-x-2 divide-[var(--border-ink)] mb-10">
          {highlightCards.map((card) => (
            <Link
              key={card.id}
              href="/#services"
              className="flex items-start gap-3.5 p-5 sm:p-6 bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-alt)] transition-colors group"
            >
              <div
                className={`w-11 h-11 rounded-xl border-2 border-[var(--border-ink)] shadow-[var(--shadow-sm)] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 ${card.iconBg}`}
              >
                {card.icon}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-sm sm:text-base font-bold text-[var(--text-primary)] leading-tight">
                  {card.title}
                </h3>
                <p className="text-xs text-[var(--text-muted)] mt-1 leading-snug">
                  {card.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Trusted Stack Strip */}
        <div className="pt-2 text-center">
          <p className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[var(--text-muted)] mb-4">
            PRODUCTION STACK FOR STARTUPS &amp; GROWING BUSINESSES
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {brandLogos.map((name) => (
              <span
                key={name}
                className="px-3.5 py-1.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-muted)] text-xs font-semibold text-[var(--text-secondary)]"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
