import { PortfolioFooter } from "@/components/layout/PortfolioFooter";
import { ProjectDetailHero } from "@/components/projects/ProjectDetailHero";
import { ProjectDetailNavbar } from "@/components/projects/ProjectDetailNavbar";
import { ProjectFooterCTA } from "@/components/projects/ProjectFooterCTA";
import { ProjectNavigation } from "@/components/projects/ProjectNavigation";
import { ProjectSectionRenderer } from "@/components/projects/ProjectSectionRenderer";
import { Container } from "@/components/ui/Container";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { ScrollableBackground } from "@/components/ui/ScrollableBackground";
import { getAdjacentProjects, getAllProjects, getProjectBySlug, isProjectPublished } from "@/lib/projects";
import { getPublicImageDimensions } from "@/lib/image-dimensions";
import {
  buildOpenGraph,
  DEFAULT_OG_IMAGE,
  joinDescriptionSentences,
  SITE_URL,
} from "@/lib/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = getAllProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project || !isProjectPublished(project)) {
    return {
      title: "Project Not Found",
      description: "The requested project case study could not be found.",
    };
  }

  const canonicalUrl = `${SITE_URL}/projects/${project.slug}`;
  const ogImageUrl = project.coverImage || project.thumbnail || DEFAULT_OG_IMAGE;
  const { width, height } = getPublicImageDimensions(ogImageUrl);
  const pageTitle = `${project.title} — Case Study`;
  const fullSocialTitle = `${pageTitle} | Chiranjeev Rastogi`;
  const description = joinDescriptionSentences(
    project.tagline,
    project.shortDescription
  );

  return {
    title: pageTitle,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: buildOpenGraph({
      type: "article",
      url: canonicalUrl,
      title: fullSocialTitle,
      description,
      image: {
        url: ogImageUrl,
        width,
        height,
        alt: project.coverImageAlt || `${project.title} Cover`,
      },
    }),
    twitter: {
      card: "summary_large_image",
      title: fullSocialTitle,
      description,
      images: [ogImageUrl],
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project || !isProjectPublished(project)) {
    notFound();
  }

  const { prev, next } = getAdjacentProjects(slug);

  return (
    <div className="relative min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <CursorGlow />
      <ScrollableBackground />
      <ProjectDetailNavbar projectTitle={project.title} />

      <main id="main-content" className="flex-1 relative z-10">
        <article>
          <ProjectDetailHero project={project} />

          <div className="py-12 space-y-4">
            {project.sections.map((section) => (
              <Container
                key={section.id}
                size={section.type === "gallery" ? "wide" : "default"}
              >
                <ProjectSectionRenderer section={section} />
              </Container>
            ))}

            <Container size="default">
              <ProjectNavigation prev={prev} next={next} />
              <ProjectFooterCTA />
            </Container>
          </div>
        </article>
      </main>

      <PortfolioFooter />
    </div>
  );
}
