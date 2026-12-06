import { PortfolioNavbar } from "@/components/layout/PortfolioNavbar";
import { PortfolioFooter } from "@/components/layout/PortfolioFooter";
import { ProjectsView } from "@/components/projects/ProjectsView";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { getAllProjects } from "@/lib/projects";
import { SITE_URL } from "@/lib/seo";
import type { Metadata } from "next";

const canonicalUrl = `${SITE_URL}/projects`;

export const metadata: Metadata = {
  title: "Production Projects & Case Studies",
  description:
    "Production full-stack projects and backend case studies by Chiranjeev Rastogi built with Next.js, NestJS, TypeScript, PostgreSQL, and Redis.",
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    title: "Production Projects & Case Studies | Chiranjeev Rastogi",
    description:
      "Production full-stack projects and backend case studies by Chiranjeev Rastogi built with Next.js, NestJS, TypeScript, PostgreSQL, and Redis.",
    url: canonicalUrl,
    images: [
      {
        url: "/images/og-image-v2.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Chiranjeev Rastogi — Production Projects & Case Studies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Production Projects & Case Studies | Chiranjeev Rastogi",
    description:
      "Production full-stack projects and backend case studies by Chiranjeev Rastogi built with Next.js, NestJS, TypeScript, PostgreSQL, and Redis.",
    images: ["/images/og-image-v2.png"],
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
      <PortfolioNavbar />
      <main id="main-content" className="flex-1 relative z-10">
        <ProjectsView projects={projects} />
      </main>
      <PortfolioFooter />
    </div>
  );
}
