"use client";

import { PackageItem } from "@/data/packagesData";
import { useInquiryModal } from "@/app/context/InquiryModalContext";

interface PackageCardProps {
  pkg: PackageItem;
}

export default function PackageCard({ pkg }: PackageCardProps) {
  const isStartingPrice = typeof pkg.starting_price_inr === "number";
  const price = isStartingPrice ? pkg.starting_price_inr : pkg.price_inr;
  const formattedPrice = price ? `₹${price.toLocaleString("en-IN")}` : "Custom";

  const { openInquiryModal } = useInquiryModal();

  return (
    <div
      className={`relative rounded-2xl p-6 sm:p-7 flex flex-col justify-between brutal-card-interactive ${
        pkg.popular ? "ring-2 ring-[var(--accent-primary)] ring-offset-2 ring-offset-[var(--bg-canvas)]" : ""
      }`}
    >
      {pkg.popular && (
        <div className="absolute -top-3.5 right-5 bg-[var(--accent-highlight)] text-[var(--text-primary)] border-2 border-[var(--border-ink)] shadow-[var(--shadow-sm)] text-[11px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full">
          Most Popular
        </div>
      )}

      <div>
        {/* Header */}
        <div className="mb-5">
          <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">
            {pkg.name}
          </h3>
          <div className="flex items-baseline gap-1.5">
            {isStartingPrice && (
              <span className="text-[11px] font-mono uppercase text-[var(--text-muted)] font-bold tracking-wider">
                Starting at
              </span>
            )}
            <span className="text-3xl md:text-4xl font-extrabold text-[var(--text-primary)]">
              {formattedPrice}
            </span>
          </div>

          {pkg.max_pages && (
            <div className="inline-block mt-3 px-3 py-1 rounded-full text-xs font-mono font-bold bg-[var(--accent-cyan-soft)] border border-[var(--border-ink)] text-[var(--text-primary)]">
              Up to {pkg.max_pages} Pages Included
            </div>
          )}
        </div>

        {/* Features List */}
        <div className="border-t border-[var(--border-muted)] pt-5 mb-7">
          <p className="text-[11px] font-mono font-bold text-[var(--text-muted)] uppercase tracking-wider mb-3.5">
            Included Features
          </p>
          <ul className="space-y-2.5">
            {pkg.features.map((feature, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)] leading-snug"
              >
                <div className="w-5 h-5 rounded-md bg-[var(--accent-mint-soft)] border border-[var(--border-ink)] flex items-center justify-center shrink-0 mt-0.5">
                  <svg
                    className="w-3 h-3 text-[var(--text-primary)]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Action Button */}
      <button
        type="button"
        onClick={() =>
          openInquiryModal({
            selectedPackage: {
              id: pkg.id,
              name: pkg.name,
              priceInr: price ?? null,
            },
            sourceComponent: "package-card",
          })
        }
        className={`w-full py-3 px-5 rounded-xl font-bold text-sm text-center brutal-btn cursor-pointer ${
          pkg.popular
            ? "bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[var(--accent-primary-text)]"
            : "bg-[var(--bg-canvas)] hover:bg-[var(--bg-surface-alt)] text-[var(--text-primary)]"
        }`}
      >
        Choose {pkg.name}
      </button>
    </div>
  );
}
