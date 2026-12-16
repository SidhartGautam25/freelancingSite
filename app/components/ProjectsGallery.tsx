import { theme } from "@/theme/themeConfig";

const projects = [
  {
    name: "marqstats.com",
    tag: "Market Analytics",
    summary:
      "Data-driven market analytics web platform engineered for fast reporting, clean financial visualizations, and responsive performance.",
    stack: ["Next.js", "TypeScript", "Analytics"],
    accentBg: "bg-[var(--accent-cyan-soft)]",
    link: "https://marqstats.com",
  },
  {
    name: "godrejpropertypune.com",
    tag: "Real Estate Portal",
    summary:
      "High-converting property showcase and lead-capture portal built with structured on-page SEO and sub-second page transitions.",
    stack: ["Web Platform", "Technical SEO", "Lead Capture"],
    accentBg: "bg-[var(--accent-warm-soft)]",
    link: "https://godrejpropertypune.com",
  },
  {
    name: "maalikmemorial.co.in",
    tag: "Memorial Portal",
    summary:
      "Accessible community & memorial portal designed with calm editorial typography, reliable hosting, and fast mobile navigation.",
    stack: ["Responsive UI", "Performance", "Custom CMS"],
    accentBg: "bg-[var(--accent-violet-soft)]",
    link: "https://maalikmemorial.co.in/",
  },
  {
    name: "snapbharat.com",
    tag: "Digital Platform",
    summary:
      "Scalable consumer digital platform crafted for quick content discovery, modular APIs, and smooth cross-device rendering.",
    stack: ["Full-Stack", "Cloud", "API Integration"],
    accentBg: "bg-[var(--accent-rose-soft)]",
    link: "https://snapbharat.com",
  },
];

interface Project {
  name: string;
  tag: string;
  summary: string;
  stack: string[];
  accentBg: string;
  link: string;
}

function ProjectCard({
  proj,
  isClone = false,
}: {
  proj: Project;
  isClone?: boolean;
}) {
  return (
    <a
      href={proj.link}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={isClone ? -1 : undefined}
      className="group relative rounded-2xl overflow-hidden brutal-card-interactive w-[300px] sm:w-[370px] md:w-[420px] shrink-0 flex flex-col justify-between"
    >
      {/* Top Preview Window Header */}
      <div
        className={`px-5 py-4 border-b-2 border-[var(--border-ink)] flex items-center justify-between ${proj.accentBg}`}
      >
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-ink)]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-ink)]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-ink)]" />
        </div>
        <span className="px-3 py-0.5 bg-[var(--bg-surface)] border border-[var(--border-ink)] rounded-full text-[11px] font-mono font-bold tracking-wide text-[var(--text-primary)]">
          {proj.tag}
        </span>
      </div>

      {/* Card Body */}
      <div className="p-6 md:p-7 bg-[var(--bg-surface)] flex-1 flex flex-col justify-between">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
            Production Deployment
          </p>
          <h3 className="text-xl md:text-2xl font-extrabold text-[var(--text-primary)] mb-2.5">
            {proj.name}
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
            {proj.summary}
          </p>
          <div className="flex flex-wrap gap-1.5 mb-5">
            {proj.stack.map((tech) => (
              <span
                key={tech}
                className="text-[11px] font-mono font-medium px-2.5 py-0.5 rounded-md bg-[var(--bg-canvas)] border border-[var(--border-muted)] text-[var(--text-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
        <span className="text-sm font-bold text-[var(--accent-primary)] group-hover:text-[var(--accent-primary-hover)] transition-colors inline-flex items-center gap-1.5">
          <span>Visit website</span>
          <svg
            className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.2}
              d="M14 5l7 7m0 0l-7 7m7-7H3"
            />
          </svg>
        </span>
      </div>
    </a>
  );
}

export default function ProjectsGallery() {
  return (
    <section
      id="work"
      className="relative py-24 z-10 overflow-hidden bg-[var(--bg-surface)] border-b-2 border-[var(--border-ink)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider mb-4 bg-[var(--accent-cyan-soft)] text-[#0e7490] border-2 border-[var(--border-ink)] shadow-[var(--shadow-sm)]">
              {theme.sections.projects.badgeText}
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-3 text-[var(--text-primary)] tracking-tight">
              Featured{" "}
              <span className="underline decoration-4 decoration-[var(--accent-highlight)] underline-offset-4">
                Client Work
              </span>
            </h2>
            <p className="text-[var(--text-secondary)] max-w-xl text-base">
              A selection of our latest bespoke web platforms, software portals,
              and production web deliveries.
            </p>
          </div>
        </div>
      </div>

      {/* Edge Fades */}
      <div className="hidden sm:block absolute left-0 top-0 bottom-0 w-16 md:w-28 bg-gradient-to-r from-[var(--bg-surface)] to-transparent z-20 pointer-events-none" />
      <div className="hidden sm:block absolute right-0 top-0 bottom-0 w-16 md:w-28 bg-gradient-to-l from-[var(--bg-surface)] to-transparent z-20 pointer-events-none" />

      {/* Horizontal Scrolling Track */}
      <div className="marquee-container relative flex overflow-x-hidden w-full py-4">
        <div className="flex animate-marquee pr-6 gap-6 shrink-0">
          {projects.map((proj, i) => (
            <ProjectCard key={`p1-${i}`} proj={proj} />
          ))}
        </div>

        <div
          className="flex animate-marquee pr-6 gap-6 shrink-0"
          aria-hidden="true"
        >
          {projects.map((proj, i) => (
            <ProjectCard key={`p2-${i}`} proj={proj} isClone={true} />
          ))}
        </div>
      </div>
    </section>
  );
}
