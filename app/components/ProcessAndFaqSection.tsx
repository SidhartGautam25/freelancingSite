import Link from "next/link";
import { theme } from "@/theme/themeConfig";

const engineeringSteps = [
  {
    step: "01",
    title: "Architecture & Scoping",
    description:
      "We map your business workflow, technical stack, data models, and milestone deliverables before writing production code.",
    accent: "bg-[var(--accent-cyan-soft)]",
  },
  {
    step: "02",
    title: "UI/UX & System Design",
    description:
      "Clean, accessible interfaces with reusable design tokens and interactive prototypes built for clarity and conversion.",
    accent: "bg-[var(--accent-violet-soft)]",
  },
  {
    step: "03",
    title: "Full-Stack Engineering",
    description:
      "Type-safe Next.js, React Native, Tauri, and Node.js/Go services tested for speed, security, and Core Web Vitals.",
    accent: "bg-[var(--accent-warm-soft)]",
  },
  {
    step: "04",
    title: "Deploy, SEO & Support",
    description:
      "Automated CI/CD releases, technical SEO setup, monitoring, and 1-year dedicated maintenance after launch.",
    accent: "bg-[var(--accent-mint-soft)]",
  },
];

const faqs = [
  {
    question: "What software does devlooper studio specialize in building?",
    answer:
      "We engineer full-stack web applications with Next.js and React, cross-platform mobile apps for iOS and Android using React Native and Flutter, lightweight desktop apps with Tauri and Electron, plus bespoke internal ERPs, CRMs, APIs, and cloud automation.",
  },
  {
    question: "Do you provide transparent pricing and timelines upfront?",
    answer:
      "Yes. Standard web development, e-commerce storefront, and mobile app packages have clear upfront pricing starting at ₹8,000, while custom enterprise software is milestone-scoped with defined deliverables before kickoff.",
  },
  {
    question: "Are websites built for technical SEO and fast page speed?",
    answer:
      "Every web build includes server-side rendering or static optimization, semantic HTML, structured JSON-LD schema, XML sitemaps, clean canonical tags, and Core Web Vitals performance tuning out of the box.",
  },
  {
    question: "Do we own the source code and get post-launch support?",
    answer:
      "Yes. You retain full ownership of your custom codebase, domain, and cloud infrastructure, backed by up to 1 year of dedicated support and maintenance depending on your plan.",
  },
];

export const homeFaqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function ProcessAndFaqSection() {
  return (
    <section
      id="process"
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[var(--bg-canvas)] border-b-2 border-[var(--border-ink)] overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-60"
        style={theme.patterns.gridBoxes}
        aria-hidden
      />

      <div className="relative z-10 max-w-7xl mx-auto space-y-20">
        {/* How We Build Loop */}
        <div>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider mb-4 bg-[var(--accent-mint-soft)] text-[#065f46] border-2 border-[var(--border-ink)] shadow-[var(--shadow-sm)]">
              How We Engineer &amp; Ship
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-[var(--text-primary)] tracking-tight">
              From Idea to{" "}
              <span className="underline decoration-4 decoration-[var(--accent-highlight)] underline-offset-4">
                Production Loop
              </span>
            </h2>
            <p className="text-[var(--text-secondary)] max-w-2xl mx-auto text-base leading-relaxed">
              Every project follows a predictable engineering workflow with live
              development previews, clean architecture, and measurable speed.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {engineeringSteps.map((item) => (
              <div
                key={item.step}
                className="brutal-surface rounded-2xl p-6 flex flex-col justify-between bg-[var(--bg-surface)]"
              >
                <div>
                  <span
                    className={`inline-block px-3 py-1 rounded-lg border-2 border-[var(--border-ink)] font-mono text-xs font-extrabold text-[var(--text-primary)] mb-4 ${item.accent}`}
                  >
                    STEP {item.step}
                  </span>
                  <h3 className="text-lg font-extrabold text-[var(--text-primary)] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Engineering FAQ */}
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--accent-primary)] block mb-1.5">
                Studio FAQ
              </span>
              <h2 className="text-2xl md:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight">
                Common Questions Answered
              </h2>
            </div>
            <div className="flex items-center gap-3 text-xs font-bold">
              <Link
                href="/packages"
                className="px-4 py-2 rounded-xl bg-[var(--bg-surface)] text-[var(--text-primary)] brutal-btn"
              >
                Compare Packages
              </Link>
              <Link
                href="/blog"
                className="px-4 py-2 rounded-xl bg-[var(--bg-surface)] text-[var(--text-primary)] brutal-btn"
              >
                Read Engineering Blog
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="brutal-surface-sm rounded-2xl p-6 bg-[var(--bg-surface)]"
              >
                <h3 className="text-base font-extrabold text-[var(--text-primary)] mb-2 leading-snug">
                  {faq.question}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
