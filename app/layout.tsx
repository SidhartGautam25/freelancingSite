import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import "./globals.css";
import { InquiryModalProvider } from "@/app/context/InquiryModalContext";
import InquiryModal from "@/app/components/InquiryModal";
import { fontVariablesClassName } from "@/config/fonts";
import { siteConfig } from "@/config/site";
import { activeTheme, themeToCssVars } from "@/theme/themeConfig";

const siteUrl = siteConfig.url;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: activeTheme.colors.canvas,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "devlooperstudio | Bespoke Web Engineering, Mobile Apps & Custom Software",
    template: "%s | devlooper studio",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "web development studio",
    "custom software development",
    "mobile app development",
    "Next.js agency",
    "React Native developers",
    "bespoke engineering",
    "enterprise software India",
    "full stack development",
    "UI UX design",
    "devlooper studio",
  ],
  authors: [{ name: siteConfig.name, url: siteUrl }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  icons: {
    icon: [
      { url: "/brand-logo.png", sizes: "any" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: ["/brand-logo.png"],
    apple: [
      { url: "/brand-logo.png", sizes: "any" },
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${siteUrl}/`,
    title:
      "devlooperstudio | Bespoke Web Engineering, Mobile Apps & Custom Software",
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "devlooper studio - Premium Web & Software Engineering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "devlooperstudio | Bespoke Web Engineering & Software Architecture",
    description:
      "Full-cycle web development, high-performance cross-platform mobile apps, and custom enterprise software engineering.",
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const sameAsLinks = siteConfig.socialLinks.map((s) => s.href);

const jsonLdSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: siteConfig.name,
      url: `${siteUrl}/`,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/brand-logo.png`,
        width: 512,
        height: 512,
      },
      image: `${siteUrl}/brand-logo.png`,
      description:
        "High-end bespoke web engineering, cross-platform apps, and custom software studio.",
      ...(sameAsLinks.length > 0 ? { sameAs: sameAsLinks } : {}),
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: siteConfig.email,
        availableLanguage: ["English", "Hindi"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: siteConfig.name,
      description:
        "High-end bespoke web development, design, and software engineering for modern startups and businesses.",
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#service`,
      name: siteConfig.name,
      url: `${siteUrl}/`,
      logo: `${siteUrl}/brand-logo.png`,
      image: `${siteUrl}${siteConfig.ogImage}`,
      priceRange: "₹₹",
      email: siteConfig.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bangalore",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
      areaServed: {
        "@type": "AdministrativeArea",
        name: "Worldwide",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cssVars = themeToCssVars(activeTheme) as CSSProperties;

  return (
    <html
      lang="en"
      data-theme={activeTheme.id}
      style={cssVars}
      suppressHydrationWarning
      className={`${fontVariablesClassName} h-full antialiased`}
    >
      <body
        className="min-h-full flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]"
        suppressHydrationWarning
      >
        <script
          id="schema-org-graph"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLdSchema),
          }}
        />
        <InquiryModalProvider>
          {children}
          <InquiryModal />
        </InquiryModalProvider>
      </body>
    </html>
  );
}
