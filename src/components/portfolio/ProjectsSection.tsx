import { Container } from "@/components/ui/Container";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectCaseStudy } from "@/types/project";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

interface ProjectsSectionProps {
  projects: ProjectCaseStudy[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="py-[64px] min-[901px]:py-[92px] border-b border-[var(--line)] overflow-x-clip"
    >
      <Container size="reference">
        {/* Centered Header Matching Reference Showcase */}
        <div data-reveal="" data-reveal-dir="left" className="text-center max-w-2xl mx-auto mb-10 min-[901px]:mb-12">
          <div className="flex items-center justify-center gap-4 mb-4">
            <span
              aria-hidden="true"
              className="hidden sm:block h-px w-20 bg-gradient-to-r from-transparent to-[var(--line-strong)]"
            />
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[var(--line)] bg-[var(--surf)] text-xs font-medium text-[var(--text)]">
              <span className="w-2 h-2 rounded-full bg-[var(--acc)]" aria-hidden="true" />
              <span>Featured Projects</span>
            </span>
            <span
              aria-hidden="true"
              className="hidden sm:block h-px w-20 bg-gradient-to-l from-transparent to-[var(--line-strong)]"
            />
          </div>

          <h2 className="text-[clamp(28px,4.8vw,48px)] font-bold leading-[1.12] tracking-[-0.03em] text-[var(--text)] mb-3">
            Building{" "}
            <em className="not-italic text-gradient-accent">Real-World</em>{" "}
            Solutions
          </h2>

          <p className="text-sm sm:text-base text-[var(--sec)] leading-[1.6]">
            Production platforms engineered from database schema to user experience.
          </p>
        </div>

        {/* 2-Card Featured Showcase Grid (Poojawala + HiChandra) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {projects.slice(0, 2).map((project, idx) => (
            <div
              key={project.slug}
              data-reveal=""
              data-reveal-dir={idx % 2 === 0 ? "left" : "right"}
              style={{ "--reveal-delay": `${idx * 90}ms` } as React.CSSProperties}
            >
              <ProjectCard
                project={project}
                index={idx}
                variant="showcase"
                priority={idx === 0}
              />
            </div>
          ))}
        </div>

        {/* Centered Explore More Projects CTA */}
        <div data-reveal="" style={{ "--reveal-delay": "120ms" } as React.CSSProperties} className="flex justify-center mt-8 sm:mt-10">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium text-sm sm:text-[15px] bg-[var(--surf)] text-[var(--text)] border border-[var(--line-strong)] hover:-translate-y-0.5 hover:border-[var(--acc)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
          >
            <span>Explore More Projects</span>
            <ArrowUpRight
              className="w-4 h-4 text-[var(--acc2)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.85}
              aria-hidden="true"
            />
          </Link>
        </div>
      </Container>
    </section>
  );
}
