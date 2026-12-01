import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { GithubIcon } from "@/components/ui/icons";
import { TechLogo } from "@/components/ui/TechLogo";
import { ProjectCaseStudy } from "@/types/project";
import { ArrowRight, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface ProjectCardProps {
  project: ProjectCaseStudy;
  priority?: boolean;
  showFeaturedBadge?: boolean;
  index?: number;
  variant?: "catalog" | "reference";
  featuredSpan?: boolean;
}

const IDENTITY_ACCENTS: Record<string, string> = {
  poojawala: "border-amber-500/30 hover:border-amber-500/60",
  hichandra: "border-emerald-500/30 hover:border-emerald-500/60",
  "nestjs-url-shortener": "border-indigo-500/30 hover:border-[var(--acc)]",
};

export function ProjectCard({
  project,
  priority = false,
  showFeaturedBadge = false,
  index,
  variant = "catalog",
  featuredSpan = false,
}: ProjectCardProps) {
  const displayNum = String(project.order ?? 1).padStart(2, "0");
  const liveUrl = project.liveUrl;
  const imageSrc = project.coverImage || project.thumbnail;
  const isInternshipProject = project.category === "Professional Experience";

  if (variant === "reference") {
    const attributionLine = isInternshipProject
      ? `Internship Project${project.organization ? ` · ${project.organization}` : ""}`
      : `Independent Development · ${project.role}`;
    const identityFrame =
      IDENTITY_ACCENTS[project.slug] ?? "border-[var(--line)]";

    return (
      <article
        className={`group rounded-[22px] bg-[var(--surf)] border border-[var(--line)] overflow-hidden flex flex-col transition-all duration-300 hover:border-[var(--acc)] hover:-translate-y-1 motion-reduce:transform-none ${
          featuredSpan ? "min-[901px]:col-span-2 min-[901px]:flex-row" : ""
        }`}
      >
        {/* Real Project Cover Visual */}
        {imageSrc && (
          <Link
            href={`/projects/${project.slug}`}
            tabIndex={-1}
            aria-hidden="true"
            className={`relative block overflow-hidden bg-[var(--surf-2)] border-b ${
              featuredSpan
                ? "aspect-[16/9] min-[901px]:aspect-auto min-[901px]:flex-[1.15] min-[901px]:min-h-[300px] min-[901px]:border-b-0 min-[901px]:border-r"
                : "aspect-[16/9]"
            } ${identityFrame}`}
          >
            <Image
              src={imageSrc}
              alt={project.coverImageAlt || `${project.title} Cover Preview`}
              fill
              sizes={
                featuredSpan
                  ? "(max-width: 900px) 100vw, 560px"
                  : "(max-width: 900px) 100vw, 520px"
              }
              className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transform-none"
              priority={priority}
            />
          </Link>
        )}

        {/* Project Editorial Body (.pb) */}
        <div
          className={`flex flex-col flex-1 min-w-0 ${
            featuredSpan ? "p-6 min-[901px]:p-9 min-[901px]:flex-1" : "p-6"
          }`}
        >
          <div className="font-mono text-[12px] text-[var(--acc)]">
            {attributionLine}
          </div>

          <h3
            className={`font-bold tracking-[-0.02em] text-[var(--text)] mt-1.5 mb-0.5 group-hover:text-[var(--acc)] transition-colors ${
              featuredSpan ? "text-[28px] min-[901px]:text-[36px]" : "text-[26px]"
            }`}
          >
            <Link href={`/projects/${project.slug}`}>{project.title}</Link>
          </h3>

          <p className="font-medium text-[15px] text-[var(--text)] mb-2.5">
            {project.tagline}
          </p>

          <p className="text-[15px] text-[var(--sec)] leading-[1.6] mb-4">
            {project.shortDescription}
          </p>

          {/* Compact Technology Stack Tags */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.techStack.slice(0, featuredSpan ? 8 : 6).map((tech) => (
              <span
                key={tech.name}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1 rounded-[8px] bg-[var(--soft)] text-[var(--text)]"
              >
                <TechLogo
                  name={tech.name}
                  className="w-3 h-3 text-[var(--acc)] shrink-0"
                />
                <span>{tech.name}</span>
              </span>
            ))}
          </div>

          {/* Actions (.row) */}
          <div className="flex flex-wrap gap-2.5 mt-auto pt-3 border-t border-[var(--line)]">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[14px] font-medium bg-[var(--text)] text-[var(--bg)] border border-[var(--text)] hover:-translate-y-0.5 hover:border-[var(--acc)] transition-all duration-200"
            >
              <span>View case study</span>
            </Link>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} source code on GitHub`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[14px] font-medium bg-[var(--surf)] text-[var(--text)] border border-[var(--line)] hover:-translate-y-0.5 hover:border-[var(--acc)] transition-all duration-200"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
            )}

            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View live demo of ${project.title}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[14px] font-medium bg-[var(--surf)] text-[var(--text)] border border-[var(--line)] hover:-translate-y-0.5 hover:border-[var(--acc)] transition-all duration-200"
              >
                <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>Live demo</span>
              </a>
            )}
          </div>
        </div>
      </article>
    );
  }

  // Default "catalog" variant used by /projects (ProjectsView) — preserved unchanged
  const isEven = (index ?? (project.order ? project.order - 1 : 0)) % 2 === 0;

  return (
    <Card className="p-6 sm:p-8 bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--acc)]/40 transition-colors relative overflow-hidden group rounded-2xl">
      <div
        className={`flex flex-col ${
          isEven ? "lg:flex-row" : "lg:flex-row-reverse"
        } gap-6 lg:gap-10 items-stretch`}
      >
        {imageSrc && (
          <Link
            href={`/projects/${project.slug}`}
            className="block relative w-full aspect-[16/10] sm:aspect-[16/9] lg:aspect-[4/3] lg:w-[44%] xl:w-[42%] shrink-0 rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] group-hover:border-[var(--border-strong)] transition-colors"
            tabIndex={-1}
            aria-hidden="true"
          >
            <Image
              src={imageSrc}
              alt={project.coverImageAlt || `${project.title} Cover Preview`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 520px"
              className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transform-none"
              priority={priority}
            />
          </Link>
        )}

        <div className="flex-1 min-w-0 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 mb-3">
              <span className="font-mono text-xs sm:text-sm font-medium tabular-nums text-[var(--acc-text)]">
                {displayNum}.
              </span>
              <Badge variant={isInternshipProject ? "accent" : "default"}>
                {isInternshipProject
                  ? "Internship Project"
                  : "Independent Development"}
              </Badge>

              {showFeaturedBadge && project.featured && (
                <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono font-medium bg-[var(--acc-muted)] text-[var(--acc-text)] border border-[var(--acc)]/25">
                  Featured
                </span>
              )}

              <span className="text-xs font-mono text-[var(--text-tertiary)] inline-flex items-center gap-2 flex-wrap">
                <span>{project.role}</span>
                {project.organization && (
                  <>
                    <span>&bull;</span>
                    {project.organizationLogo && (
                      <span className="w-4 h-4 rounded bg-white dark:bg-black border border-[var(--border-subtle)] inline-flex items-center justify-center p-0.5 shrink-0 overflow-hidden">
                        <Image
                          src={project.organizationLogo}
                          alt={project.organization}
                          width={16}
                          height={16}
                          className="object-contain"
                        />
                      </span>
                    )}
                    <span>{project.organization}</span>
                  </>
                )}
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-[var(--text-primary)] mb-2 group-hover:text-[var(--acc-text)] transition-colors">
              <Link href={`/projects/${project.slug}`}>{project.title}</Link>
            </h3>

            <p className="font-mono text-xs sm:text-sm text-[var(--acc-text)] mb-3">
              {project.tagline}
            </p>

            <p className="text-base text-[var(--text-secondary)] leading-relaxed mb-5 max-w-[65ch]">
              {project.shortDescription}
            </p>

            <div className="flex flex-wrap gap-2 mb-5">
              {project.techStack.map((tech) => (
                <span
                  key={tech.name}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-secondary)]"
                >
                  <TechLogo
                    name={tech.name}
                    className="w-3.5 h-3.5 text-[var(--acc-text)] shrink-0"
                  />
                  <span>{tech.name}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[var(--border-subtle)] mt-auto">
            <Button
              href={`/projects/${project.slug}`}
              variant="primary"
              size="sm"
              className="font-mono text-xs"
            >
              <span>View case study</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Button>

            {project.githubUrl && (
              <Button
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="sm"
                className="font-mono text-xs"
                aria-label={`View ${project.title} source code on GitHub`}
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </Button>
            )}

            {liveUrl && (
              <Button
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="sm"
                className="font-mono text-xs"
                aria-label={`View live demo of ${project.title}`}
              >
                <ExternalLink
                  className="w-4 h-4 text-[var(--mute)]"
                  strokeWidth={1.5}
                />
                <span>Live demo</span>
              </Button>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
