import { PortfolioNavbar } from "@/components/layout/PortfolioNavbar";
import { PortfolioFooter } from "@/components/layout/PortfolioFooter";
import { ProjectsView } from "@/components/projects/ProjectsView";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { ScrollableBackground } from "@/components/ui/ScrollableBackground";
import { ScrollRevealObserver } from "@/components/ui/ScrollRevealObserver";
import { getAllProjects } from "@/lib/projects";
import { buildOpenGraph, DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo";
import type { Metadata } from "next";

const canonicalUrl = `${SITE_URL}/projects`;
const socialTitle = "Production Projects & Case Studies | Chiranjeev Rastogi";
const pageDescription =
  "Production full-stack projects and backend case studies by Chiranjeev Rastogi built with Next.js, NestJS, TypeScript, PostgreSQL, and Redis.";

export const metadata: Metadata = {
  title: "Production Projects & Case Studies",
  description: pageDescription,
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: buildOpenGraph({
    type: "website",
    url: canonicalUrl,
    title: socialTitle,
    description: pageDescription,
    image: {
      url: DEFAULT_OG_IMAGE,
      width: 1200,
      height: 630,
      alt: "Chiranjeev Rastogi — Production Projects & Case Studies",
    },
  }),
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description: pageDescription,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Production Projects & Case Studies by Chiranjeev Rastogi",
    url: canonicalUrl,
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: project.title,
      url: `${SITE_URL}/projects/${project.slug}`,
    })),
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <CursorGlow />
      <ScrollableBackground />
      <ScrollRevealObserver />
      <PortfolioNavbar />
      <main id="main-content" className="flex-1 relative z-10">
        <ProjectsView projects={projects} />
      </main>
      <PortfolioFooter />
    </div>
  );
}
