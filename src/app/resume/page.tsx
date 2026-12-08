import { PortfolioFooter } from "@/components/layout/PortfolioFooter";
import { PortfolioNavbar } from "@/components/layout/PortfolioNavbar";
import { Container } from "@/components/ui/Container";
import { CursorGlow } from "@/components/ui/CursorGlow";
import {
  getAllSkills,
  getCertifications,
  getEducation,
  getSiteConfig,
} from "@/lib/content";
import { getAllProjects } from "@/lib/projects";
import { buildOpenGraph, DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo";
import { ArrowUpRight, Download } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

const canonicalUrl = `${SITE_URL}/resume`;
const pageTitle = "Resume — Full-Stack & Backend Engineer";
const socialTitle = `${pageTitle} | Chiranjeev Rastogi`;
const pageDescription =
  "Resume of Chiranjeev Rastogi, Full-Stack & Backend Engineer: NestJS, Node.js, TypeScript, PostgreSQL, Next.js experience, projects, and PDF download.";

export const metadata: Metadata = {
  title: pageTitle,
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
      alt: "Chiranjeev Rastogi — Full-Stack & Backend Engineer Resume",
    },
  }),
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description: pageDescription,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function ResumePage() {
  const site = getSiteConfig();
  const education = getEducation();
  const certifications = getCertifications();
  const skills = getAllSkills();
  const projects = getAllProjects();

  return (
    <div className="relative min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <CursorGlow />
      <PortfolioNavbar />

      <main
        id="main-content"
        className="flex-1 relative z-10 pt-28 pb-20 sm:pt-32 sm:pb-24"
      >
        <Container size="reference">
          <div className="max-w-4xl mx-auto space-y-12">
            {/* Header & Direct PDF Download */}
            <header className="pb-8 border-b border-[var(--line)] space-y-5">
              <div className="space-y-2">
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[var(--acc-text)]">
                  {site.location}
                </p>
                <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[var(--text)]">
                  {site.name}
                </h1>
                <p className="text-base sm:text-lg text-[var(--sec)]">
                  {site.title}
                </p>
              </div>

              <p className="text-sm sm:text-base text-[var(--sec)] leading-relaxed max-w-2xl">
                Backend-focused full-stack engineer shipping modular Node.js,
                NestJS, TypeScript, and PostgreSQL architectures paired with
                React and Next.js interfaces.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="/resume/Chiranjeev_Rastogi_Resume.pdf"
                  download="Chiranjeev_Rastogi_Resume.pdf"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--text)] text-[var(--bg)] text-sm font-medium transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                >
                  <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Download Resume (PDF)</span>
                </a>

                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[var(--line-strong)] bg-[var(--surf)] text-[var(--text)] text-sm font-medium hover:border-[var(--acc)] transition-colors"
                >
                  <span>Explore Portfolio</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>

                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[var(--line)] bg-[var(--surf)] text-[var(--sec)] hover:text-[var(--text)] text-sm font-medium transition-colors"
                >
                  <span>Case Studies</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </header>

            {/* Experience */}
            <section aria-labelledby="resume-experience" className="space-y-5">
              <h2
                id="resume-experience"
                className="text-2xl font-bold tracking-[-0.02em] text-[var(--text)]"
              >
                Experience
              </h2>

              <div className="space-y-4">
                <article className="rounded-[20px] border border-[var(--line)] bg-[var(--surf)] p-6 space-y-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-bold text-[var(--text)]">
                      Node.js Backend Developer Intern
                    </h3>
                    <span className="text-xs text-[var(--sec)]">
                      Digixito Media Pvt. Ltd. &middot; 6 months &middot; Noida (On-site)
                    </span>
                  </div>
                  <ul className="list-disc pl-5 space-y-1.5 text-sm text-[var(--sec)] leading-relaxed">
                    <li>
                      Built modular REST endpoints for Poojawala and HiChandra
                      with NestJS, TypeScript, PostgreSQL, and TypeORM.
                    </li>
                    <li>
                      Implemented stateless JWT authentication with role-based
                      access control for Customer, Service Provider, and Admin.
                    </li>
                    <li>
                      Integrated Razorpay payment links with HMAC-SHA256 webhook
                      reconciliation, automated PDF tax invoices via Puppeteer,
                      and AWS S3 presigned URL uploads.
                    </li>
                  </ul>
                </article>

                <article className="rounded-[20px] border border-[var(--line)] bg-[var(--surf)] p-6 space-y-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-bold text-[var(--text)]">
                      Software Engineer, Independent Projects
                    </h3>
                    <span className="text-xs text-[var(--sec)]">
                      2024 &ndash; Present &middot; Ghaziabad
                    </span>
                  </div>
                  <ul className="list-disc pl-5 space-y-1.5 text-sm text-[var(--sec)] leading-relaxed">
                    <li>
                      Built Nimbus Weather with Next.js 16, React Query,
                      Open-Meteo + OpenStreetMap Nominatim integration, and
                      interactive MapLibre GL precipitation radar.
                    </li>
                    <li>
                      Built NestJS REST services with Jest unit
                      tests, Supertest HTTP tests, rate limiting, Helmet, and
                      Swagger/OpenAPI documentation.
                    </li>
                  </ul>
                </article>
              </div>
            </section>

            {/* Technical Skills */}
            <section aria-labelledby="resume-skills" className="space-y-5">
              <h2
                id="resume-skills"
                className="text-2xl font-bold tracking-[-0.02em] text-[var(--text)]"
              >
                Technical Skills
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {skills.map((category) => (
                  <div
                    key={category.id}
                    className="rounded-[20px] border border-[var(--line)] bg-[var(--surf)] p-5 space-y-2.5"
                  >
                    <h3 className="text-sm font-semibold text-[var(--text)]">
                      {category.title}
                    </h3>
                    <p className="text-xs text-[var(--sec)] leading-relaxed">
                      {category.skills
                        .filter((s) => s.level !== "Learning")
                        .map((s) => s.name)
                        .join(" · ")}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Production Case Studies */}
            <section aria-labelledby="resume-projects" className="space-y-5">
              <h2
                id="resume-projects"
                className="text-2xl font-bold tracking-[-0.02em] text-[var(--text)]"
              >
                Production Case Studies
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {projects.map((project) => (
                  <article
                    key={project.slug}
                    className="rounded-[20px] border border-[var(--line)] bg-[var(--surf)] p-5 space-y-2"
                  >
                    <h3 className="text-base font-bold text-[var(--text)]">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="hover:text-[var(--acc-text)] transition-colors"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="text-xs text-[var(--sec)] leading-relaxed">
                      {project.shortDescription}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            {/* Education & Certifications */}
            <section aria-labelledby="resume-education" className="space-y-5">
              <h2
                id="resume-education"
                className="text-2xl font-bold tracking-[-0.02em] text-[var(--text)]"
              >
                Education &amp; Certifications
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {education.map((edu) => (
                  <div
                    key={edu.id}
                    className="rounded-[20px] border border-[var(--line)] bg-[var(--surf)] p-5 space-y-1.5"
                  >
                    <p className="text-xs font-medium text-[var(--acc-text)]">
                      {edu.status} &middot; {edu.period}
                    </p>
                    <h3 className="text-base font-bold text-[var(--text)]">
                      {edu.degree}
                    </h3>
                    <p className="text-xs text-[var(--sec)]">{edu.institution}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-[20px] border border-[var(--line)] bg-[var(--surf)] p-5">
                <h3 className="text-sm font-semibold text-[var(--text)] mb-2">
                  Certifications
                </h3>
                <ul className="space-y-1 text-sm text-[var(--sec)]">
                  {certifications.map((cert) => (
                    <li key={cert.id}>
                      {cert.title} &mdash; {cert.issuer}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>
        </Container>
      </main>

      <PortfolioFooter />
    </div>
  );
}
