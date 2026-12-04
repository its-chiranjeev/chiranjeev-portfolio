import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GithubIcon } from "@/components/ui/icons";
import { TechLogo } from "@/components/ui/TechLogo";
import { ProjectHeroShowcase } from "@/components/projects/ProjectHeroShowcase";
import { HeroShowcaseSlide, ProjectCaseStudy } from "@/types/project";
import { Calendar, ExternalLink, Layers, ShieldCheck, User } from "lucide-react";

interface ProjectDetailHeroProps {
  project: ProjectCaseStudy;
}

export function ProjectDetailHero({ project }: ProjectDetailHeroProps) {
  const slides: HeroShowcaseSlide[] =
    project.heroShowcase && project.heroShowcase.length > 0
      ? project.heroShowcase
      : project.coverImage || project.thumbnail
        ? [
            {
              src: (project.coverImage || project.thumbnail)!,
              alt: project.coverImageAlt || `${project.title} Cover`,
              label: "Product Overview",
              caption: project.tagline,
            },
          ]
        : [];

  return (
    <section className="pt-10 sm:pt-12 pb-14 border-b border-[var(--line)]">
      <Container size="wide">
        {/* Top Two-Column Editorial Header + Snapshot Card */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-8 items-start mb-9">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--acc)] px-3 py-1 rounded-full bg-[var(--acc-muted)] border border-[var(--acc)]/25">
                Case Study
              </span>
              <Badge
                variant={
                  project.category === "Professional Experience"
                    ? "accent"
                    : "pill"
                }
              >
                {project.category}
              </Badge>
            </div>

            <h1 className="text-[clamp(34px,5.2vw,56px)] font-bold leading-[1.06] tracking-[-0.03em] text-[var(--text)] mb-3">
              {project.title}
            </h1>

            <p className="text-base sm:text-lg text-[var(--text)]/90 font-medium mb-3 max-w-2xl leading-snug">
              {project.tagline}
            </p>

            <p className="text-sm sm:text-[15px] text-[var(--sec)] leading-[1.65] max-w-2xl mb-6">
              {project.shortDescription}
            </p>

            {(project.githubUrl ||
              project.frontendGithubUrl ||
              project.liveUrl) && (
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5">
                {project.githubUrl && (
                  <Button
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="pill-primary"
                    size="sm"
                    className={
                      !project.frontendGithubUrl && !project.liveUrl
                        ? "col-span-2 sm:w-auto justify-center"
                        : !project.frontendGithubUrl
                          ? "justify-center"
                          : "justify-center"
                    }
                  >
                    <GithubIcon className="w-4 h-4 shrink-0" />
                    <span>
                      {project.frontendGithubUrl
                        ? "Backend Repo"
                        : "GitHub Repo"}
                    </span>
                  </Button>
                )}

                {project.frontendGithubUrl && (
                  <Button
                    href={project.frontendGithubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="pill-secondary"
                    size="sm"
                    className="justify-center"
                  >
                    <GithubIcon className="w-4 h-4 shrink-0" />
                    <span>Frontend Repo</span>
                  </Button>
                )}

                {project.liveUrl && (
                  <Button
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="pill-secondary"
                    size="sm"
                    className="col-span-2 sm:col-span-1 justify-center"
                  >
                    <ExternalLink className="w-4 h-4 shrink-0" />
                    <span>View Live Deployment</span>
                  </Button>
                )}
              </div>
            )}
          </div>

          {/* Compact Project Metadata Card */}
          <aside
            aria-label="Project metadata"
            className="rounded-[20px] bg-[var(--surf)] border border-[var(--line)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 divide-y sm:divide-y-0 sm:gap-px lg:gap-0 lg:divide-y divide-[var(--line)] overflow-hidden"
          >
            <div className="flex items-center gap-3.5 px-5 py-3.5 bg-[var(--surf)]">
              <div className="p-2 rounded-[10px] bg-[var(--surf-2)] border border-[var(--line)] text-[var(--acc)] shrink-0">
                <User className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] uppercase tracking-[0.12em] text-[var(--sec)] block">
                  Engineering Role
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[var(--text)]">
                  {project.role}
                </span>
              </div>
            </div>

            {project.organization && (
              <div className="flex items-center gap-3.5 px-5 py-3.5 bg-[var(--surf)]">
                <div className="p-2 rounded-[10px] bg-[var(--surf-2)] border border-[var(--line)] text-[var(--acc)] shrink-0">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] uppercase tracking-[0.12em] text-[var(--sec)] block">
                    Organization
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-[var(--text)]">
                    {project.organization}
                  </span>
                </div>
              </div>
            )}

            {project.domainLabel && (
              <div className="flex items-center gap-3.5 px-5 py-3.5 bg-[var(--surf)]">
                <div className="p-2 rounded-[10px] bg-[var(--surf-2)] border border-[var(--line)] text-[var(--acc)] shrink-0">
                  <Layers className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] uppercase tracking-[0.12em] text-[var(--sec)] block">
                    Domain
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-[var(--text)]">
                    {project.domainLabel}
                  </span>
                </div>
              </div>
            )}

            {project.duration && (
              <div className="flex items-center gap-3.5 px-5 py-3.5 bg-[var(--surf)]">
                <div className="p-2 rounded-[10px] bg-[var(--surf-2)] border border-[var(--line)] text-[var(--acc)] shrink-0">
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] uppercase tracking-[0.12em] text-[var(--sec)] block">
                    Timeline
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-[var(--text)]">
                    {project.duration}
                  </span>
                </div>
              </div>
            )}
          </aside>
        </div>

        {/* Modern Core Technologies & Tooling Showcase with Brand Icons */}
        <div className="pt-6 border-t border-[var(--line)]">
          <div className="flex items-center justify-between gap-2 mb-3.5">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--acc)]">
              Core Technologies & Tooling
            </h2>
            <span className="text-xs text-[var(--sec)]">
              {project.techStack.length} technologies
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
            {project.techStack.map((tech) => (
              <div
                key={tech.name}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-[12px] bg-[var(--surf)] border border-[var(--line)] hover:border-[var(--acc)]/50 transition-colors min-w-0"
              >
                <div className="w-7 h-7 rounded-lg bg-[var(--surf-2)] border border-[var(--line)] flex items-center justify-center shrink-0">
                  <TechLogo
                    name={tech.name}
                    className="w-4 h-4 text-[var(--acc)]"
                  />
                </div>
                <div className="min-w-0">
                  <span className="block text-xs font-semibold text-[var(--text)] truncate">
                    {tech.name}
                  </span>
                  <span className="block text-[10px] text-[var(--sec)] truncate">
                    {tech.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dual-Frame Visual Overview (Both images visible side-by-side, compact size) */}
        <ProjectHeroShowcase projectTitle={project.title} slides={slides} />
      </Container>
    </section>
  );
}
