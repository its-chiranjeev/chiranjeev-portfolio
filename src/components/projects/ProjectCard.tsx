import { Button } from "@/components/ui/Button";
import { GithubIcon } from "@/components/ui/icons";
import { TechLogo } from "@/components/ui/TechLogo";
import { ProjectCaseStudy } from "@/types/project";
import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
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

const PROJECT_ACCENT_GLOW: Record<string, string> = {
  poojawala:
    "radial-gradient(600px circle at 20% 0%, rgba(217,119,6,0.12), transparent 60%)",
  hichandra:
    "radial-gradient(600px circle at 20% 0%, rgba(16,185,129,0.12), transparent 60%)",
  "nestjs-url-shortener":
    "radial-gradient(600px circle at 20% 0%, rgba(99,102,241,0.14), transparent 60%)",
};

export function ProjectCard({
  project,
  priority = false,
  showFeaturedBadge = false,
  index,
  variant = "catalog",
  featuredSpan = false,
}: ProjectCardProps) {
  const displayNum = String(project.order ?? (index ?? 0) + 1).padStart(2, "0");
  const liveUrl = project.liveUrl;
  const imageSrc = project.coverImage || project.thumbnail;
  const isInternshipProject = project.category === "Professional Experience";
  const accentGlow =
    PROJECT_ACCENT_GLOW[project.slug] ??
    "radial-gradient(600px circle at 20% 0%, rgba(var(--acc-rgb),0.10), transparent 60%)";

  if (variant === "reference") {
    const attributionLine = isInternshipProject
      ? `Internship${project.organization ? ` · ${project.organization}` : ""}`
      : `Independent · ${project.role}`;
    const maxTechs = featuredSpan ? 4 : 3;
    const visibleTechs = project.techStack.slice(0, maxTechs);
    const remainingTechs = Math.max(0, project.techStack.length - maxTechs);

    return (
      <article
        className={`group relative rounded-[24px] bg-[var(--surf)] border border-[var(--line)] overflow-hidden flex flex-col transition-all duration-300 hover:border-[var(--acc)]/60 hover:-translate-y-1 hover:shadow-[0_20px_48px_rgba(0,0,0,0.12)] dark:hover:shadow-[0_24px_56px_rgba(0,0,0,0.48)] motion-reduce:transform-none ${
          featuredSpan ? "min-[901px]:col-span-2 min-[901px]:flex-row" : ""
        }`}
      >
        {/* Subtle per-project ambient glow on hover */}
        <div
          aria-hidden="true"
          style={{ background: accentGlow }}
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        />

        {/* Edge-to-Edge Project Visual */}
        {imageSrc && (
          <Link
            href={`/projects/${project.slug}`}
            tabIndex={-1}
            aria-hidden="true"
            className={`relative block overflow-hidden bg-[var(--bg)] shrink-0 ${
              featuredSpan
                ? "aspect-[16/10] min-[901px]:aspect-auto min-[901px]:w-[52%] min-[901px]:min-h-[340px]"
                : "aspect-[16/10]"
            }`}
          >
            <Image
              src={imageSrc}
              alt={project.coverImageAlt || `${project.title} Cover Preview`}
              fill
              sizes={
                featuredSpan
                  ? "(max-width: 900px) 100vw, 580px"
                  : "(max-width: 900px) 100vw, 540px"
              }
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
              priority={priority}
            />
            {/* Subtle edge scrim for badge legibility & smooth transition */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-black/20 pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 ring-1 ring-inset ring-white/10 pointer-events-none"
            />

            {/* Floating Top-Left Index Pill */}
            <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-black/55 backdrop-blur-md text-white/95 border border-white/15">
                <span className="text-[var(--acc2)]">{displayNum}</span>
                {featuredSpan && (
                  <>
                    <span className="text-white/40">·</span>
                    <span>Featured Case Study</span>
                  </>
                )}
              </span>
            </div>

            {/* Floating Top-Right Open Arrow on Hover */}
            <span className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-black/50 backdrop-blur-md border border-white/15 flex items-center justify-center text-white/80 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
            </span>
          </Link>
        )}

        {/* Editorial Content Column */}
        <div
          className={`relative z-10 flex flex-col flex-1 min-w-0 ${
            featuredSpan
              ? "p-6 sm:p-7 min-[901px]:p-9 justify-between"
              : "p-6 sm:p-7"
          }`}
        >
          <div>
            <div className="flex items-center gap-2 font-mono text-[11.5px] tracking-wide uppercase text-[var(--acc)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--acc2)] shrink-0" />
              <span className="truncate">{attributionLine}</span>
            </div>

            <h3
              className={`font-bold tracking-[-0.025em] text-[var(--text)] mt-2 mb-1 group-hover:text-[var(--acc)] transition-colors ${
                featuredSpan
                  ? "text-[26px] sm:text-[30px] min-[901px]:text-[34px] leading-[1.12]"
                  : "text-[24px] sm:text-[26px] leading-[1.16]"
              }`}
            >
              <Link href={`/projects/${project.slug}`}>{project.title}</Link>
            </h3>

            <p className="font-medium text-[14px] sm:text-[15px] text-[var(--text)]/90 m-0 mb-2.5 leading-snug">
              {project.tagline}
            </p>

            <p className="text-[14px] sm:text-[15px] text-[var(--sec)] leading-[1.6] m-0 line-clamp-3">
              {project.shortDescription}
            </p>

            {/* Curated Tech Stack Strip */}
            {visibleTechs.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 mt-4">
                {visibleTechs.map((tech) => (
                  <span
                    key={tech.name}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--surf-2)] border border-[var(--line)] text-[11px] font-mono text-[var(--sec)]"
                  >
                    <TechLogo
                      name={tech.name}
                      className="w-3 h-3 text-[var(--acc)] shrink-0"
                    />
                    <span>{tech.name}</span>
                  </span>
                ))}
                {remainingTechs > 0 && (
                  <span className="inline-flex items-center px-2 py-1 rounded-full bg-[var(--surf-2)]/70 border border-[var(--line)] text-[11px] font-mono text-[var(--sec)]">
                    +{remainingTechs}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Actions Row */}
          <div className="flex flex-wrap items-center gap-2 mt-6 pt-4 border-t border-[var(--line)]/70">
            <Link
              href={`/projects/${project.slug}`}
              className="group/btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13.5px] font-semibold bg-[var(--text)] text-[var(--bg)] border border-[var(--text)] hover:-translate-y-0.5 hover:border-[var(--acc)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
            >
              <span>View case study</span>
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5"
                strokeWidth={2}
              />
            </Link>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} source code on GitHub`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[13.5px] font-medium bg-[var(--surf-2)]/80 text-[var(--text)] border border-[var(--line)] hover:-translate-y-0.5 hover:border-[var(--acc)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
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
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[13.5px] font-medium bg-[var(--surf-2)]/80 text-[var(--text)] border border-[var(--line)] hover:-translate-y-0.5 hover:border-[var(--acc)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[var(--acc)]" strokeWidth={1.75} />
                <span>Live</span>
              </a>
            )}
          </div>
        </div>
      </article>
    );
  }

  // Catalog variant used by /projects (ProjectsView)
  const isEven = (index ?? (project.order ? project.order - 1 : 0)) % 2 === 0;
  const maxCatalogTechs = 5;
  const visibleCatalogTechs = project.techStack.slice(0, maxCatalogTechs);
  const remainingCatalogTechs = Math.max(
    0,
    project.techStack.length - maxCatalogTechs
  );

  return (
    <article className="group relative rounded-[24px] bg-[var(--surf)] border border-[var(--line)] overflow-hidden transition-all duration-300 hover:border-[var(--acc)]/60 hover:shadow-[0_20px_48px_rgba(0,0,0,0.12)] dark:hover:shadow-[0_24px_56px_rgba(0,0,0,0.48)]">
      {/* Subtle per-project ambient glow on hover */}
      <div
        aria-hidden="true"
        style={{ background: accentGlow }}
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      />

      <div
        className={`relative z-10 flex flex-col ${
          isEven ? "lg:flex-row" : "lg:flex-row-reverse"
        } items-stretch`}
      >
        {/* Edge-to-Edge Media Showcase */}
        {imageSrc && (
          <Link
            href={`/projects/${project.slug}`}
            className="block relative w-full aspect-[16/10] lg:aspect-auto lg:w-[44%] xl:w-[43%] lg:min-h-[340px] shrink-0 overflow-hidden bg-[var(--bg)]"
            tabIndex={-1}
            aria-hidden="true"
          >
            <Image
              src={imageSrc}
              alt={project.coverImageAlt || `${project.title} Cover Preview`}
              fill
              sizes="(max-width: 1024px) 100vw, 520px"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
              priority={priority}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/25 pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 ring-1 ring-inset ring-white/10 pointer-events-none"
            />

            {/* Floating Top-Left Index & Category Badge */}
            <div className="absolute top-3.5 left-3.5 flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-black/60 backdrop-blur-md text-white/95 border border-white/15">
                <span className="text-[var(--acc2)]">{displayNum}</span>
                <span className="text-white/40">·</span>
                <span>
                  {isInternshipProject ? "Internship" : "Open Source"}
                </span>
              </span>

              {showFeaturedBadge && project.featured && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-black/60 backdrop-blur-md text-emerald-300 border border-emerald-400/25">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Featured</span>
                </span>
              )}
            </div>

            {/* Floating Top-Right Open Arrow */}
            <span className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-black/50 backdrop-blur-md border border-white/15 flex items-center justify-center text-white/80 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
            </span>
          </Link>
        )}

        {/* Content Column */}
        <div className="flex-1 min-w-0 p-5 sm:p-7 lg:p-8 flex flex-col justify-between">
          <div>
            {/* Clean Single-Line Role & Organization Eyebrow */}
            <div className="flex items-center gap-2 text-[11.5px] font-mono text-[var(--sec)] mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--acc)] shrink-0" />
              <span className="truncate">
                {project.role}
                {project.organization ? ` · ${project.organization}` : ""}
              </span>
            </div>

            <h3 className="text-2xl sm:text-[28px] lg:text-[30px] font-bold tracking-[-0.025em] text-[var(--text)] mb-1.5 group-hover:text-[var(--acc)] transition-colors leading-[1.15]">
              <Link href={`/projects/${project.slug}`}>{project.title}</Link>
            </h3>

            <p className="font-medium text-[13.5px] sm:text-[14.5px] text-[var(--acc)] mb-3 leading-snug">
              {project.tagline}
            </p>

            <p className="text-[14px] sm:text-[15px] text-[var(--sec)] leading-[1.6] mb-5 max-w-[62ch]">
              {project.shortDescription}
            </p>

            {/* Curated Tech Stack Strip (max 5 + overflow count) */}
            <div className="flex flex-wrap items-center gap-1.5 mb-5">
              {visibleCatalogTechs.map((tech) => (
                <span
                  key={tech.name}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--surf-2)] border border-[var(--line)] text-[11.5px] font-mono text-[var(--sec)]"
                >
                  <TechLogo
                    name={tech.name}
                    className="w-3.5 h-3.5 text-[var(--acc)] shrink-0"
                  />
                  <span>{tech.name}</span>
                </span>
              ))}
              {remainingCatalogTechs > 0 && (
                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[var(--surf-2)]/70 border border-[var(--line)] text-[11.5px] font-mono text-[var(--sec)]">
                  +{remainingCatalogTechs} more
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-[var(--line)]/70 mt-auto">
            <Button
              href={`/projects/${project.slug}`}
              variant="pill-primary"
              size="sm"
            >
              <span>View case study</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
            </Button>

            {project.githubUrl && (
              <Button
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="pill-secondary"
                size="sm"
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
                variant="pill-secondary"
                size="sm"
                aria-label={`View live demo of ${project.title}`}
              >
                <ExternalLink
                  className="w-3.5 h-3.5 text-[var(--acc)]"
                  strokeWidth={1.75}
                />
                <span>Live demo</span>
              </Button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
