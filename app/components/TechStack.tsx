"use client";

import { technologiesData, TechnologyItem } from "@/data/technologiesData";
import { theme } from "@/theme/themeConfig";

function TechBadge({ tech }: { tech: TechnologyItem }) {
  return (
    <div className="group relative flex items-center gap-3.5 px-4 py-3 rounded-xl brutal-surface-sm hover:-translate-y-0.5 transition-transform select-none shrink-0">
      {/* Brand Icon Container */}
      <div className="w-9 h-9 rounded-lg flex items-center justify-center p-2 border-2 border-[var(--border-ink)] bg-[var(--bg-canvas)] shrink-0">
        <svg
          className="w-full h-full"
          viewBox={tech.viewBox || "0 0 24 24"}
          fill={tech.brandColor === "#ffffff" ? "#111827" : tech.brandColor}
        >
          <path d={tech.svgPath} />
        </svg>
      </div>

      {/* Info */}
      <div className="flex flex-col">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-[var(--text-primary)] whitespace-nowrap">
            {tech.name}
          </span>
          <span className="text-[10px] font-mono font-bold text-[var(--text-secondary)] px-2 py-0.5 rounded-md bg-[var(--bg-surface-alt)] border border-[var(--border-muted)] whitespace-nowrap">
            {tech.category}
          </span>
        </div>
        <span className="text-[11px] text-[var(--text-muted)] max-w-[200px] truncate">
          {tech.tagline}
        </span>
      </div>
    </div>
  );
}

export default function TechStack() {
  const row1 = technologiesData.slice(0, 8);
  const row2 = technologiesData.slice(8);

  return (
    <section
      id="tech-stack"
      className="relative py-20 px-4 z-10 bg-[var(--bg-surface)] border-b-2 border-[var(--border-ink)] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto mb-10 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider mb-3 bg-[var(--accent-mint-soft)] text-[#065f46] border-2 border-[var(--border-ink)] shadow-[var(--shadow-sm)]">
          {theme.sections.techStack.badgeText}
        </div>
        <h2 className="text-2xl md:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight">
          Our Technology Stack
        </h2>
        <p className="text-[var(--text-secondary)] max-w-xl mx-auto text-xs md:text-sm mt-2">
          Battle-tested frameworks, runtimes, cloud platforms, and security
          libraries engineered for production.
        </p>
      </div>

      {/* Edge Fade Overlays */}
      <div className="hidden sm:block absolute left-0 top-0 bottom-0 w-16 md:w-28 bg-gradient-to-r from-[var(--bg-surface)] to-transparent z-20 pointer-events-none" />
      <div className="hidden sm:block absolute right-0 top-0 bottom-0 w-16 md:w-28 bg-gradient-to-l from-[var(--bg-surface)] to-transparent z-20 pointer-events-none" />

      {/* Dual Row Marquee */}
      <div className="marquee-container space-y-4 relative w-full overflow-hidden py-2">
        <div className="flex w-full overflow-x-hidden">
          <div className="flex animate-marquee gap-4 shrink-0 pr-4">
            {row1.map((tech) => (
              <TechBadge key={`r1-a-${tech.id}`} tech={tech} />
            ))}
          </div>
          <div
            className="flex animate-marquee gap-4 shrink-0 pr-4"
            aria-hidden="true"
          >
            {row1.map((tech) => (
              <TechBadge key={`r1-b-${tech.id}`} tech={tech} />
            ))}
          </div>
        </div>

        <div className="flex w-full overflow-x-hidden">
          <div className="flex animate-marquee-reverse gap-4 shrink-0 pr-4">
            {row2.map((tech) => (
              <TechBadge key={`r2-a-${tech.id}`} tech={tech} />
            ))}
          </div>
          <div
            className="flex animate-marquee-reverse gap-4 shrink-0 pr-4"
            aria-hidden="true"
          >
            {row2.map((tech) => (
              <TechBadge key={`r2-b-${tech.id}`} tech={tech} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
