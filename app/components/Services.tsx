"use client";

import { useState } from "react";
import { expertiseData } from "@/data/expertiseData";
import { theme } from "@/theme/themeConfig";
import ExpertiseCard from "./ExpertiseCard";

const filterTabs = [
  { id: "all", label: "All Capabilities" },
  { id: "development", label: "Web & Mobile" },
  { id: "software", label: "Desktop & Custom Software" },
  { id: "marketing", label: "SEO & Growth" },
  { id: "design", label: "UI/UX & Cloud" },
];

export default function Services() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredItems = expertiseData.filter((item) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "development") return item.category === "development";
    if (activeFilter === "software") return item.category === "software";
    if (activeFilter === "marketing") return item.category === "marketing";
    if (activeFilter === "design")
      return item.category === "design" || item.id === "cloud-devops";
    return true;
  });

  return (
    <section
      id="services"
      className="relative py-24 px-4 sm:px-6 lg:px-8 z-10 bg-[var(--bg-surface)] border-b-2 border-[var(--border-ink)]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider mb-4 bg-[var(--accent-cyan-soft)] text-[#0e7490] border-2 border-[var(--border-ink)] shadow-[var(--shadow-sm)]">
            {theme.sections.services.badgeText}
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-[var(--text-primary)] tracking-tight">
            Our{" "}
            <span className="underline decoration-4 decoration-[var(--accent-highlight)] underline-offset-4">
              Core Expertise
            </span>
          </h2>
          <p className="text-[var(--text-secondary)] max-w-2xl mx-auto text-base leading-relaxed">
            From cross-platform mobile and desktop applications to bespoke
            enterprise software, digital marketing, and technical SEO, we
            engineer comprehensive software solutions tailored to growth.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap justify-center gap-2.5 md:gap-3 mb-12">
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`px-5 py-2.5 rounded-full text-xs md:text-sm font-bold brutal-btn cursor-pointer ${
                  isActive
                    ? "bg-[var(--accent-primary)] text-[var(--accent-primary-text)]"
                    : "bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:bg-[var(--bg-surface-alt)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Expertise Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {filteredItems.map((item, idx) => (
            <ExpertiseCard key={item.id} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
