"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useInquiryModal } from "@/app/context/InquiryModalContext";
import { siteConfig } from "@/config/site";

export default function Navbar() {
  const { openInquiryModal } = useInquiryModal();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 brutal-nav transition-colors duration-200 px-4 sm:px-6 lg:px-8 py-3.5">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Original Brand Logo + Wordmark */}
        <Link
          href="/"
          className="text-lg md:text-xl font-bold tracking-tight text-[var(--text-primary)] flex items-center gap-3 group shrink-0"
        >
          <div className="relative w-9 h-9 rounded-xl overflow-hidden flex items-center justify-center bg-[#010818] border-2 border-[var(--border-ink)] shadow-[var(--shadow-sm)] shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5">
            <Image
              src={siteConfig.logoIcon}
              alt={`${siteConfig.name} logo`}
              width={36}
              height={36}
              className="w-full h-full object-cover"
              priority
            />
          </div>
          <span className="font-[family-name:var(--font-display)] font-bold tracking-tight text-[var(--text-primary)]">
            <span>{siteConfig.brandLeft}</span>{" "}
            <span className="font-semibold text-[var(--text-secondary)]">
              {siteConfig.brandRight}
            </span>
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center justify-center gap-7 text-sm font-semibold text-[var(--text-secondary)]">
          {siteConfig.navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-[var(--text-primary)] hover:underline underline-offset-4 decoration-2 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => openInquiryModal({ sourceComponent: "navbar-cta" })}
            className="hidden md:inline-flex items-center gap-2 bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[var(--accent-primary-text)] px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold brutal-btn cursor-pointer"
          >
            <span>Start Project</span>
            <svg
              className="w-3.5 h-3.5"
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

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[var(--bg-surface)] text-[var(--text-primary)] brutal-btn cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.2}
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="md:hidden mt-3 pt-3 pb-4 px-2 border-t-2 border-[var(--border-ink)] bg-[var(--bg-surface)] space-y-2">
          {siteConfig.navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface-alt)]"
            >
              {link.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openInquiryModal({ sourceComponent: "navbar-mobile-cta" });
            }}
            className="w-full mt-2 inline-flex items-center justify-center gap-2 bg-[var(--accent-primary)] text-[var(--accent-primary-text)] px-5 py-2.5 rounded-xl text-sm font-bold brutal-btn cursor-pointer"
          >
            <span>Start Project &rarr;</span>
          </button>
        </div>
      )}
    </nav>
  );
}
