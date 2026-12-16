export interface SocialLink {
  label: string;
  href: string;
}

export const siteConfig = {
  name: "devlooper studio",
  brandLeft: "devlooper",
  brandRight: "studio",
  shortName: "devlooperstudio",
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
    "https://devlooperstudio.com",
  email: "contact@devlooperstudio.com",
  location: "Bangalore & Remote Globally",
  availabilityLabel: "Available for New Project Bookings",
  logoIcon: "/logo-icon.png",
  brandLogo: "/brand-logo.png",
  ogImage: "/og-image.png",
  description:
    "Full-cycle web development, high-performance cross-platform mobile apps, and custom enterprise software engineering for modern startups and businesses.",
  navLinks: [
    { label: "Expertise", href: "/#services" },
    { label: "Technologies", href: "/#tech-stack" },
    { label: "Packages", href: "/packages" },
    { label: "Blog", href: "/blog" },
    { label: "Work", href: "/#work" },
    { label: "Contact", href: "/#contact" },
  ],
  // Add verified profile URLs here (e.g. Instagram, GitHub, LinkedIn) so JSON-LD `sameAs` only lists real studio pages
  socialLinks: [] as SocialLink[],
} as const;
