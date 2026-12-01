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
import {
  getAllSkills,
  getCertifications,
  getEducation,
  getExperience,
  getSiteConfig,
} from "@/lib/content";
import { getFeaturedProjects } from "@/lib/projects";
import type { Metadata } from "next";

const siteUrl = (process.env.SITE_URL?.trim() || "http://localhost:3000").replace(/\/+$/, "");
const canonicalUrl = `${siteUrl}/portfolio`;

export const metadata: Metadata = {
  title: "Main Portfolio",
  description:
    "Explore the engineering portfolio of Chiranjeev Rastogi: Full-stack web applications, NestJS and PostgreSQL case studies, technical skills taxonomy, internship experience, and education.",
  ...(canonicalUrl
    ? {
        alternates: {
          canonical: canonicalUrl,
        },
        openGraph: {
          title: "Main Portfolio | Chiranjeev Rastogi",
          description:
            "Explore the engineering portfolio of Chiranjeev Rastogi: Full-stack web applications, NestJS and PostgreSQL case studies, technical skills taxonomy, internship experience, and education.",
          url: canonicalUrl,
          images: [
            {
              url: "/images/og-image-v2.png",
              width: 1200,
              height: 630,
              type: "image/png",
              alt: "Chiranjeev Rastogi — Main Portfolio",
            },
          ],
        },
      }
    : {}),
  twitter: {
    card: "summary_large_image",
    title: "Main Portfolio | Chiranjeev Rastogi",
    description:
      "Explore the engineering portfolio of Chiranjeev Rastogi: Full-stack web applications, NestJS and PostgreSQL case studies, technical skills taxonomy, internship experience, and education.",
    images: ["/images/og-image-v2.png"],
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
  const experiences = getExperience();
  const projects = getFeaturedProjects();
  const education = getEducation();
  const certifications = getCertifications();

  const totalSkillCount = skills.reduce(
    (sum, category) => sum + category.skills.length,
    0
  );

  const verifiedTechNames = [
    ...skills.flatMap((category) => category.skills.map((s) => s.name)),
    ...projects.flatMap((project) => project.techStack.map((t) => t.name)),
  ].map((name) => name.toLowerCase());

  const marqueeTechnologies = MARQUEE_ORDER.filter((label) =>
    verifiedTechNames.some((entry) => entry.includes(label.toLowerCase()))
  );

  const primaryDegree =
    education.find((item) => item.id === "bca-ccsu") ?? education[0];

  return (
    <div className="portfolio-experience relative min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <CursorGlow />
      <PortfolioNavbar />
      <main id="main-content" className="flex-1 relative z-10">
        <PortfolioHero
          name={site.name}
          title={site.title}
          location={site.location}
        />
        <StatisticsStrip
          internshipDuration="6 mo"
          featuredProjectCount={projects.length}
          skillCount={totalSkillCount}
          degreeCode={primaryDegree ? "BCA" : "BCA"}
          degreeSubtitle={
            primaryDegree
              ? `CCSU, ${primaryDegree.period.replace(/\s*—\s*/, "–")}`
              : "CCSU, 2023–2026"
          }
        />
        <TechMarquee technologies={marqueeTechnologies} />
        <AboutSection
          education={education}
          certifications={certifications}
        />
        <SkillsSection categories={skills} />
        <ExperienceSection experiences={experiences} />
        <ProjectsSection projects={projects} />
        <WhatIBuildSection />
        <ContactSection site={site} />
      </main>
      <PortfolioFooter isPortfolioPage />
    </div>
  );
}
