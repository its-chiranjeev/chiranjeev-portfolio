import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GithubIcon } from "@/components/ui/icons";
import { ProjectCaseStudy } from "@/types/project";
import { Calendar, ExternalLink, ShieldCheck, User } from "lucide-react";
import Image from "next/image";

interface ProjectDetailHeroProps {
  project: ProjectCaseStudy;
}

export function ProjectDetailHero({ project }: ProjectDetailHeroProps) {
  return (
    <section className="pt-12 pb-16 border-b border-[var(--line)]">
      <Container size="wide">
        {/* Top Indicator */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--acc)] px-3 py-1 rounded-full bg-[var(--acc-muted)] border border-[var(--acc)]/25">
            CASE STUDY 0{project.order}
          </span>
          <Badge variant={project.category === "Professional Experience" ? "accent" : "pill"}>
            {project.category}
          </Badge>
        </div>

        {/* Title */}
        <h1 className="text-[clamp(34px,5.5vw,60px)] font-bold leading-[1.06] tracking-[-0.03em] text-[var(--text)] mb-4">
          {project.title}
        </h1>

        {/* Tagline */}
        <p className="font-mono text-base sm:text-lg text-[var(--sec)] mb-7 max-w-3xl leading-relaxed">
          {project.tagline}
        </p>

        {/* Metadata Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-5 sm:p-6 rounded-[22px] bg-[var(--surf)] border border-[var(--line)] mb-8">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-[10px] bg-[var(--surf-2)] border border-[var(--line)] text-[var(--acc)] shrink-0">
              <User className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--sec)] block">
                Engineering Role
              </span>
              <span className="text-xs sm:text-sm font-semibold text-[var(--text)]">
                {project.role}
              </span>
            </div>
          </div>

          {project.organization && (
            <div className="flex items-start gap-3">
              {project.organizationLogo ? (
                <div className="w-8 h-8 rounded-[10px] bg-black border border-[var(--line)] shrink-0 flex items-center justify-center p-1 overflow-hidden">
                  <Image
                    src={project.organizationLogo}
                    alt={project.organization}
                    width={28}
                    height={28}
                    className="object-contain"
                  />
                </div>
              ) : (
                <div className="p-2 rounded-[10px] bg-[var(--surf-2)] border border-[var(--line)] text-[var(--acc)] shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
              )}
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--sec)] block">
                  Organization
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[var(--text)]">
                  {project.organization}
                </span>
              </div>
            </div>
          )}

          {project.duration && (
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-[10px] bg-[var(--surf-2)] border border-[var(--line)] text-[var(--acc)] shrink-0">
                <Calendar className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--sec)] block">
                  Timeline
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[var(--text)] font-mono">
                  {project.duration}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Executive Summary */}
        <div className="mb-8 max-w-4xl">
          <h2 className="text-xs font-mono uppercase tracking-[0.14em] text-[var(--acc)] mb-2">
            Executive Summary
          </h2>
          <p className="text-base text-[var(--sec)] leading-relaxed">
            {project.shortDescription}
          </p>
        </div>

        {/* Tech Stack Pills */}
        <div className="mb-8">
          <h2 className="text-xs font-mono uppercase tracking-[0.14em] text-[var(--acc)] mb-3">
            Core Technologies & Tooling
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech.name}
                className="px-3 py-1.5 rounded-[10px] bg-[var(--surf)] border border-[var(--line)] text-xs font-mono text-[var(--text)] flex items-center gap-2 hover:border-[var(--line-strong)] transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--acc2)]" />
                <span>{tech.name}</span>
                <span className="text-[10px] text-[var(--sec)] border-l border-[var(--line)] pl-1.5">
                  {tech.category}
                </span>
              </span>
            ))}
          </div>
        </div>

        {/* Actions / Outgoing Links */}
        {(project.githubUrl || project.liveUrl) && (
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[var(--line)]">
            {project.githubUrl && (
              <Button
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="pill-primary"
                size="sm"
              >
                <GithubIcon className="w-4 h-4" />
                <span>View GitHub Repository</span>
              </Button>
            )}

            {project.liveUrl && (
              <Button
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="pill-secondary"
                size="sm"
              >
                <ExternalLink className="w-4 h-4" />
                <span>View Live Deployment</span>
              </Button>
            )}
          </div>
        )}

        {/* Project Detail Edge-to-Edge Cover Image */}
        {(project.coverImage || project.thumbnail) && (
          <div className="mt-8 relative aspect-video w-full rounded-[24px] overflow-hidden border border-[var(--line)] shadow-2xl bg-[var(--surf)]">
            <Image
              src={project.coverImage || project.thumbnail!}
              alt={project.coverImageAlt || `${project.title} Cover`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1200px"
              className="object-cover object-center"
              priority
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 ring-1 ring-inset ring-white/10 pointer-events-none"
            />
          </div>
        )}
      </Container>
    </section>
  );
}
