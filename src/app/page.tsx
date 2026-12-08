import { getSiteConfig, getEducation } from "@/lib/content";
import { getAllProjects } from "@/lib/projects";
import { buildOpenGraph, DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";

const canonicalUrl = `${SITE_URL}/`;
const pageTitle = "Chiranjeev Rastogi — Full-Stack & Backend Engineer";
const pageDescription =
  "Full-stack & backend engineer in Ghaziabad building scalable Node.js, NestJS, TypeScript, Next.js, and PostgreSQL systems and real-time APIs.";

export const metadata: Metadata = {
  title: {
    absolute: pageTitle,
  },
  description: pageDescription,
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: buildOpenGraph({
    type: "website",
    url: canonicalUrl,
    title: pageTitle,
    description: pageDescription,
    image: {
      url: DEFAULT_OG_IMAGE,
      width: 1200,
      height: 630,
      alt: "Chiranjeev Rastogi — Personal Brand Identity (CR Monogram)",
    },
  }),
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function RootPage() {
  const site = getSiteConfig();
  const projects = getAllProjects();
  const education = getEducation();

  return (
    <main
      id="main-content"
      className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] px-6 py-16 sm:py-24"
    >
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="space-y-4">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[var(--acc-text)]">
            {site.location}
          </p>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-[-0.04em] leading-[1.02] text-[var(--text)]">
            {site.name}
          </h1>
          <p className="text-lg sm:text-xl text-[var(--sec)] max-w-2xl leading-relaxed">
            {site.title}. Building full-stack web applications with React and
            Next.js, modular Node.js and NestJS backends, PostgreSQL schemas,
            and real-time Socket.IO services.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/portfolio"
              className="inline-flex items-center px-5 py-2.5 rounded-full bg-[var(--text)] text-[var(--bg)] text-sm font-medium"
            >
              Enter Portfolio
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center px-5 py-2.5 rounded-full border border-[var(--line-strong)] bg-[var(--surf)] text-[var(--text)] text-sm font-medium"
            >
              Explore Projects
            </Link>
            <Link
              href="/resume"
              className="inline-flex items-center px-5 py-2.5 rounded-full border border-[var(--line)] bg-[var(--surf)] text-[var(--sec)] hover:text-[var(--text)] text-sm font-medium"
            >
              Resume
            </Link>
            <a
              href="/resume/Chiranjeev_Rastogi_Resume.pdf"
              download="Chiranjeev_Rastogi_Resume.pdf"
              className="inline-flex items-center px-5 py-2.5 rounded-full border border-[var(--line)] bg-[var(--surf)] text-[var(--sec)] hover:text-[var(--text)] text-sm font-medium"
            >
              Download Resume (PDF)
            </a>
          </div>
        </header>

        <section aria-labelledby="root-projects-heading" className="space-y-4">
          <h2
            id="root-projects-heading"
            className="text-2xl font-bold tracking-[-0.02em] text-[var(--text)]"
          >
            Production Projects &amp; Case Studies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {projects.map((project) => (
              <article
                key={project.slug}
                className="rounded-2xl border border-[var(--line)] bg-[var(--surf)] p-5 space-y-2"
              >
                <h3 className="text-lg font-semibold text-[var(--text)]">
                  <Link href={`/projects/${project.slug}`} className="hover:underline">
                    {project.title}
                  </Link>
                </h3>
                <p className="text-sm text-[var(--sec)] leading-relaxed">
                  {project.shortDescription}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="root-background-heading" className="space-y-3">
          <h2
            id="root-background-heading"
            className="text-xl font-bold tracking-[-0.02em] text-[var(--text)]"
          >
            Background &amp; Education
          </h2>
          <p className="text-sm text-[var(--sec)] leading-relaxed max-w-2xl">
            Completed a 6-month Node.js Backend Developer internship at Digixito
            Media Pvt. Ltd. (Noida), engineering multi-role RBAC APIs, booking
            workflows, Razorpay webhooks, and automated tax invoicing.
          </p>
          <ul className="text-sm text-[var(--sec)] space-y-1 list-disc pl-5">
            {education.map((edu) => (
              <li key={edu.id}>
                {edu.degree} — {edu.institution} ({edu.period})
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
