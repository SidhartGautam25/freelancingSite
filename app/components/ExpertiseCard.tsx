"use client";

import { ExpertiseItem } from "@/data/expertiseData";
import { useInquiryModal } from "@/app/context/InquiryModalContext";
import { theme } from "@/theme/themeConfig";

interface ExpertiseCardProps {
  item: ExpertiseItem;
  index?: number;
}

const iconBgPalette = [
  "bg-[var(--accent-cyan-soft)]",
  "bg-[var(--accent-violet-soft)]",
  "bg-[var(--accent-mint-soft)]",
  "bg-[var(--accent-warm-soft)]",
  "bg-[var(--accent-rose-soft)]",
  "bg-[#dbeafe]",
];

function renderIcon(icon: string) {
  switch (icon) {
    case "code":
      return (
        <svg
          className="w-6 h-6 text-[var(--text-primary)]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
          />
        </svg>
      );
    case "mobile":
      return (
        <svg
          className="w-6 h-6 text-[var(--text-primary)]"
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
      );
    case "desktop":
      return (
        <svg
          className="w-6 h-6 text-[var(--text-primary)]"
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
      );
    case "cube":
      return (
        <svg
          className="w-6 h-6 text-[var(--text-primary)]"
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
      );
    case "search":
      return (
        <svg
          className="w-6 h-6 text-[var(--text-primary)]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      );
    case "chart":
      return (
        <svg
          className="w-6 h-6 text-[var(--text-primary)]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
          />
        </svg>
      );
    case "brush":
      return (
        <svg
          className="w-6 h-6 text-[var(--text-primary)]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M7 21a4 4 0 01-4-4 4 4 0 014-4h2.5a2.5 2.5 0 002.5-2.5V8a4 4 0 014-4 4 4 0 014 4v1a4 4 0 01-4 4h-2.5A2.5 2.5 0 0011 15.5V17a4 4 0 01-4 4z"
          />
        </svg>
      );
    case "cloud":
    default:
      return (
        <svg
          className="w-6 h-6 text-[var(--text-primary)]"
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
      );
  }
}

export default function ExpertiseCard({
  item,
  index = 0,
}: ExpertiseCardProps) {
  const { openInquiryModal } = useInquiryModal();
  const topBarClass = theme.cardTopBars[index % theme.cardTopBars.length];
  const iconBgClass = iconBgPalette[index % iconBgPalette.length];

  return (
    <div className="group brutal-card-interactive rounded-2xl overflow-hidden flex flex-col justify-between">
      <div>
        {/* Crisp Neo-Brutalist Top Accent Bar */}
        <div className={`h-2 w-full border-b-2 border-[var(--border-ink)] ${topBarClass}`} />

        <div className="p-6 sm:p-7">
          {/* Top Header: Icon + Badge */}
          <div className="flex items-center justify-between gap-4 mb-5">
            <div
              className={`w-12 h-12 rounded-xl border-2 border-[var(--border-ink)] shadow-[var(--shadow-sm)] flex items-center justify-center shrink-0 ${iconBgClass}`}
            >
              {renderIcon(item.icon)}
            </div>
            <span className="px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-[var(--bg-canvas)] border-2 border-[var(--border-ink)] text-[var(--text-primary)]">
              {item.badge}
            </span>
          </div>

          {/* Title & Description */}
          <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2.5 leading-snug">
            {item.title}
          </h3>
          <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-5">
            {item.description}
          </p>

          {/* Key Highlights */}
          <div className="space-y-2.5 pt-4 border-t border-[var(--border-muted)]">
            <p className="text-[11px] font-mono font-bold text-[var(--text-muted)] uppercase tracking-wider mb-2.5">
              Core Capabilities
            </p>
            {item.highlights.map((highlight, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 text-xs md:text-sm text-[var(--text-secondary)]"
              >
                <span className="text-[var(--accent-primary)] font-bold shrink-0 mt-0.5">
                  ■
                </span>
                <span className="leading-snug">{highlight}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tech Stack Pills & CTA */}
      <div className="px-6 sm:px-7 pb-6 sm:pb-7">
        <div className="flex flex-wrap gap-1.5 mb-5 pt-4 border-t border-[var(--border-muted)]">
          {item.technologies.map((tech, idx) => (
            <span
              key={idx}
              className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-md bg-[var(--bg-canvas)] border border-[var(--border-muted)] text-[var(--text-secondary)]"
            >
              {tech}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={() =>
            openInquiryModal({
              selectedPackage: {
                id: item.id,
                name: item.title,
                priceInr: null,
              },
              sourceComponent: "expertise-card",
            })
          }
          className="inline-flex items-center gap-2 text-sm font-bold text-[var(--accent-primary)] hover:text-[var(--accent-primary-hover)] transition-colors cursor-pointer text-left"
        >
          <span>Discuss your {item.title.split(" ")[0]} project</span>
          <svg
            className="w-4 h-4 transition-transform group-hover:translate-x-1"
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
        </button>
      </div>
    </div>
  );
}
