import type { Metadata } from "next";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import Services from "./components/Services";
import RecentBlogSection from "./components/RecentBlogSection";
import TechStack from "./components/TechStack";
import PackagesSection from "./components/PackagesSection";
import ProjectsGallery from "./components/ProjectsGallery";
import ProcessAndFaqSection, {
  homeFaqJsonLd,
} from "./components/ProcessAndFaqSection";
import ContactFooter from "./components/ContactFooter";
import { listArticles, ArticleSummary } from "@/lib/blogApi";
import { siteConfig } from "@/config/site";

export const revalidate = 60;

export const metadata: Metadata = {
  alternates: {
    canonical: `${siteConfig.url}/`,
  },
};

export default async function Home() {
  let recentArticles: ArticleSummary[] = [];

  try {
    const articles = await listArticles();
    recentArticles = (articles || []).slice(0, 3);
  } catch (error) {
    console.warn("[Home] Server fetch for recent articles failed:", error);
  }

  return (
    <main className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <script
        id="home-faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeFaqJsonLd),
        }}
      />
      <Navbar />
      <HeroSection />
      <Services />
      <RecentBlogSection initialArticles={recentArticles} />
      <TechStack />
      <PackagesSection showViewAllButton={true} />
      <ProjectsGallery />
      <ProcessAndFaqSection />
      <ContactFooter />
    </main>
  );
}
