"use client";

import { useState } from "react";
import Link from "next/link";
import { packagesData } from "@/data/packagesData";
import { theme } from "@/theme/themeConfig";
import { useInquiryModal } from "@/app/context/InquiryModalContext";
import PackageCard from "./PackageCard";

interface PackagesSectionProps {
  showViewAllButton?: boolean;
  isStandalonePage?: boolean;
}

export default function PackagesSection({
  showViewAllButton = false,
  isStandalonePage = false,
}: PackagesSectionProps) {
  const { openInquiryModal } = useInquiryModal();
  const { services } = packagesData.agency;
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);

  const activeCategory = services[activeCategoryIndex] || services[0];

  return (
    <section
      id="packages"
      className="relative py-24 px-4 sm:px-6 lg:px-8 z-10 overflow-hidden bg-[var(--bg-canvas)] border-b-2 border-[var(--border-ink)]"
    >
      {/* Subtle Dot Matrix Pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-65"
        style={theme.patterns.dotMatrix}
        aria-hidden
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {isStandalonePage && (
          <div className="mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-bold text-[var(--text-primary)] px-4 py-2 rounded-xl bg-[var(--bg-surface)] brutal-btn group"
            >
              <svg
                className="w-4 h-4 transition-transform group-hover:-translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              <span>Back to Home</span>
            </Link>
          </div>
        )}

        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider mb-4 bg-[var(--accent-violet-soft)] text-[#5b21b6] border-2 border-[var(--border-ink)] shadow-[var(--shadow-sm)]">
            {isStandalonePage
              ? "Full Service Catalog"
              : theme.sections.packages.badgeText}
          </div>
          {isStandalonePage ? (
            <h1 className="text-3xl md:text-5xl font-extrabold mb-4 text-[var(--text-primary)] tracking-tight">
              All Packages &amp;{" "}
              <span className="underline decoration-4 decoration-[var(--accent-highlight)] underline-offset-4">
                Service Plans
              </span>
            </h1>
          ) : (
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-[var(--text-primary)] tracking-tight">
              Packages &amp;{" "}
              <span className="underline decoration-4 decoration-[var(--accent-highlight)] underline-offset-4">
                Pricing Plans
              </span>
            </h2>
          )}
          <p className="text-[var(--text-secondary)] max-w-2xl mx-auto text-base">
            Clear, honest pricing with zero hidden fees. Select a package
            tailored to your business scale, or reach out for a custom
            enterprise solution.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 md:gap-3 mb-10">
          {services.map((svc, idx) => {
            const isActive = activeCategoryIndex === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveCategoryIndex(idx)}
                className={`px-5 py-2.5 rounded-full text-sm font-bold brutal-btn cursor-pointer ${
                  isActive
                    ? "bg-[var(--accent-primary)] text-[var(--accent-primary-text)]"
                    : "bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-surface-alt)]"
                }`}
              >
                {svc.category}
              </button>
            );
          })}
        </div>

        {/* Active Category Description */}
        {activeCategory.description && (
          <div className="text-center mb-10">
            <p className="text-sm text-[var(--text-secondary)] max-w-xl mx-auto">
              {activeCategory.description}
            </p>
          </div>
        )}

        {/* Standard Tier Packages Grid */}
        {activeCategory.packages && activeCategory.packages.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {activeCategory.packages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        )}

        {/* Enterprise Deliverables View */}
        {activeCategory.deliverables && (
          <div className="brutal-surface p-7 sm:p-10 rounded-2xl max-w-4xl mx-auto">
            <div className="max-w-2xl mb-8">
              <h3 className="text-2xl font-extrabold text-[var(--text-primary)] mb-2.5">
                Tailored Architecture &amp; Add-on Deliverables
              </h3>
              <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
                Have specific business requirements, complex internal workflows,
                or high-security needs? We design and build enterprise-grade
                software to your exact specifications.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-3.5 mb-8">
              {activeCategory.deliverables.map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-4 rounded-xl bg-[var(--bg-canvas)] border-2 border-[var(--border-ink)]"
                >
                  <div className="w-5 h-5 rounded-md bg-[var(--accent-mint-soft)] border border-[var(--border-ink)] text-[var(--text-primary)] flex items-center justify-center shrink-0 mt-0.5">
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <span className="text-sm font-medium text-[var(--text-primary)]">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-6 border-t-2 border-[var(--border-ink)]">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] font-bold mb-1">
                  Pricing Model
                </p>
                <p className="text-lg font-extrabold text-[var(--text-primary)]">
                  Milestone-Based &amp; Custom Scoped
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  openInquiryModal({
                    selectedPackage: {
                      id: activeCategory.category
                        .toLowerCase()
                        .replace(/\s+/g, "-"),
                      name: `${activeCategory.category} Enterprise Proposal`,
                      priceInr: null,
                    },
                    sourceComponent: "packages-enterprise-proposal",
                  })
                }
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[var(--accent-primary-text)] font-bold text-sm brutal-btn cursor-pointer"
              >
                Request Custom Proposal
              </button>
            </div>
          </div>
        )}

        {/* View All Packages Button & Crawlable Service Line Overview */}
        {showViewAllButton && (
          <div className="mt-14 space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
              {services.map((svc, idx) => (
                <Link
                  key={svc.category}
                  href="/packages"
                  className="p-5 rounded-xl bg-[var(--bg-surface)] border-2 border-[var(--border-ink)] shadow-[var(--shadow-sm)] hover:bg-[var(--bg-surface-alt)] transition-colors text-left"
                >
                  <span className="inline-block font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--accent-primary)] mb-1">
                    {`0${idx + 1} // Service Line`}
                  </span>
                  <h3 className="text-base font-extrabold text-[var(--text-primary)] mb-1">
                    {svc.category}
                  </h3>
                  {svc.description && (
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      {svc.description}
                    </p>
                  )}
                </Link>
              ))}
            </div>

            <div className="text-center">
              <Link
                href="/packages"
                className="inline-flex items-center gap-3 px-7 py-3.5 rounded-xl bg-[var(--text-primary)] text-[var(--bg-surface)] hover:bg-[#1e293b] font-bold text-sm brutal-btn group"
              >
                <span>Explore All Packages &amp; In-Depth Details</span>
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
        )}
      </div>
    </section>
  );
}
