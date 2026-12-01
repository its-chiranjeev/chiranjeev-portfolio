import { Container } from "@/components/ui/Container";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectCaseStudy } from "@/types/project";
import Link from "next/link";

interface ProjectsSectionProps {
  projects: ProjectCaseStudy[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="py-[64px] min-[901px]:py-[92px] border-b border-[var(--line)]"
    >
      <Container size="reference">
        {/* Reference Eyebrow, Heading & Lead */}
        <div className="mb-8 min-[901px]:mb-10">
          <span className="block font-mono font-medium text-[12px] tracking-[0.14em] uppercase text-[var(--acc)]">
            Projects
          </span>
          <h2 className="text-[clamp(30px,5vw,50px)] font-bold leading-[1.1] tracking-[-0.03em] mt-[10px] mb-[14px] text-[var(--text)]">
            Systems built and{" "}
            <em className="not-italic text-[var(--acc)]">shipped.</em>
          </h2>
          <p className="text-[var(--sec)] max-w-[640px] leading-[1.6]">
            Production internship platforms and an independent open-source API.
            Each one has a full case study.
          </p>
        </div>

        {/* Reference .pg 2-Column Grid with First Project Spanning 2 Columns (.proj.big) */}
        <div className="grid grid-cols-1 min-[901px]:grid-cols-2 gap-[18px]">
          {projects.map((project, idx) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={idx}
              variant="reference"
              featuredSpan={idx === 0}
              priority={false}
            />
          ))}
        </div>

        {/* Centered View All Projects CTA (.more) */}
        <div className="text-center mt-7">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-[22px] py-[12px] rounded-full font-medium text-[15px] bg-[var(--surf)] text-[var(--text)] border border-[var(--line)] hover:-translate-y-0.5 hover:border-[var(--acc)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
          >
            View all projects &rarr;
          </Link>
        </div>
      </Container>
    </section>
  );
}
