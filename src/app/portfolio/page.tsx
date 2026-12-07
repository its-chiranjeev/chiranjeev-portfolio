import { AboutSection } from "@/components/portfolio/AboutSection";
import { ContactSection } from "@/components/portfolio/ContactSection";
import { ExperienceSection } from "@/components/portfolio/ExperienceSection";
import { PortfolioFooter } from "@/components/layout/PortfolioFooter";
import { PortfolioHero } from "@/components/portfolio/PortfolioHero";
import { PortfolioNavbar } from "@/components/layout/PortfolioNavbar";
import { ProjectsSection } from "@/components/portfolio/ProjectsSection";
import { SkillsSection } from "@/components/portfolio/SkillsSection";
import { StatisticsStrip } from "@/components/portfolio/StatisticsStrip";
import { TechMarquee } from "@/components/portfolio/TechMarquee";
import { WhatIBuildSection } from "@/components/portfolio/WhatIBuildSection";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { ScrollableBackground } from "@/components/ui/ScrollableBackground";
import { ScrollRevealObserver } from "@/components/ui/ScrollRevealObserver";
import {
  getAllSkills,
  getCertifications,
  getEducation,
  getSiteConfig,
} from "@/lib/content";
import { getFeaturedProjects } from "@/lib/projects";
import { buildOpenGraph, DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo";
import type { Metadata } from "next";

const canonicalUrl = `${SITE_URL}/portfolio`;
const socialTitle = "Full-Stack & Backend Engineering | Chiranjeev Rastogi";
const pageDescription =
  "Explore Chiranjeev Rastogi's engineering portfolio: NestJS & PostgreSQL case studies, Next.js applications, technical skills, and experience.";

export const metadata: Metadata = {
  title: "Full-Stack & Backend Engineering",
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
      alt: "Chiranjeev Rastogi — Full-Stack & Backend Engineering Portfolio",
    },
  }),
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description: pageDescription,
    images: [DEFAULT_OG_IMAGE],
  },
};

const MARQUEE_ORDER = [
  "PostgreSQL",
  "React",
  "Node.js",
  "NestJS",
  "TypeScript",
  "Next.js",
  "TypeORM",
  "Razorpay",
  "AWS S3",
  "Socket.IO",
  "MongoDB",
  "Tailwind CSS",
];

export default function PortfolioPage() {
  const site = getSiteConfig();
  const skills = getAllSkills();
  const projects = getFeaturedProjects();
  const education = getEducation();
  const certifications = getCertifications();

  const verifiedTechNames = [
    ...skills.flatMap((category) => category.skills.map((s) => s.name)),
    ...projects.flatMap((project) => project.techStack.map((t) => t.name)),
  ].map((name) => name.toLowerCase());

  const marqueeTechnologies = MARQUEE_ORDER.filter((label) =>
    verifiedTechNames.some((entry) => entry.includes(label.toLowerCase()))
  );

  const productionPlatformCount = projects.filter(
    (p) => p.category === "Professional Experience"
  ).length;

  const profilePageJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${canonicalUrl}#profilepage`,
    url: canonicalUrl,
    name: "Full-Stack & Backend Engineering | Chiranjeev Rastogi",
    mainEntity: {
      "@id": `${SITE_URL}/#person`,
    },
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageJsonLd) }}
      />
      <CursorGlow />
      <ScrollableBackground />
      <ScrollRevealObserver />
      <PortfolioNavbar />
      <main id="main-content" className="flex-1 relative z-10">
        <PortfolioHero
          name={site.name}
          title={site.title}
          location={site.location}
        >
          <StatisticsStrip
            internshipDuration="6 mo"
            featuredProjectCount={projects.length}
            skillCount={35}
            platformCount={productionPlatformCount}
          />
        </PortfolioHero>
        <TechMarquee technologies={marqueeTechnologies} />
        <AboutSection
          education={education}
          certifications={certifications}
        />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection projects={projects} />
        <WhatIBuildSection />
        <ContactSection site={site} />
      </main>
      <PortfolioFooter isPortfolioPage />
    </div>
  );
}
