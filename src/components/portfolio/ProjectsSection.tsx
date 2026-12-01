import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectCaseStudy } from "@/types/project";
import { ArrowRight, Grid } from "lucide-react";

interface ProjectsSectionProps {
  projects: ProjectCaseStudy[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="py-20 sm:py-24 border-b border-[var(--border-subtle)]"
    >
      <Container size="wide">
        <div className="mb-10 sm:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <SectionHeading
              badge="Selected work"
              title=""
              className="mb-0"
            />
            <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.06] text-[var(--text-primary)]">
              Systems built and{" "}
              <em className="serif text-[var(--acc-text)] not-italic">
                shipped.
              </em>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] max-w-[60ch] leading-relaxed">
              Case studies spanning production internship platforms and
              independent backend systems.
            </p>
          </div>

          <Button
            href="/projects"
            variant="secondary"
            size="sm"
            className="font-mono text-xs shrink-0 self-start md:self-auto"
          >
            <Grid className="w-4 h-4" strokeWidth={1.5} />
            <span>View all projects</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </Button>
        </div>

        {/* Alternating Editorial Project Rows */}
        <div className="space-y-8 sm:space-y-10">
          {projects.map((project, idx) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={idx}
              priority={false}
            />
          ))}
        </div>

        {/* Bottom Archive Link Banner */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--acc)]/40 transition-colors">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-xl">
              <h4 className="text-xl font-medium text-[var(--text-primary)]">
                Explore the full project archive
              </h4>
              <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                Browse all documented case studies, system architectures, and
                public repositories.
              </p>
            </div>

            <Button
              href="/projects"
              variant="primary"
              size="md"
              className="font-mono text-xs shrink-0 w-full sm:w-auto"
            >
              <Grid className="w-4 h-4" strokeWidth={1.5} />
              <span>View all projects</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
