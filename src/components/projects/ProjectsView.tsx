"use client";

import { Container } from "@/components/ui/Container";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectNavSidebar } from "@/components/projects/ProjectNavSidebar";
import { ProjectCaseStudy } from "@/types/project";
import { scrollToTarget } from "@/lib/smoothScroll";
import { ArrowLeft, Layers } from "lucide-react";
import { ModernChevronDownIcon, ModernFilterIcon } from "@/components/ui/icons";
import Link from "next/link";
import { useMemo, useState, useCallback, useEffect, useRef } from "react";
import { BottomSheet, BottomSheetOption } from "@/components/ui/BottomSheet";

interface ProjectsViewProps {
  projects: ProjectCaseStudy[];
}

export function ProjectsView({ projects }: ProjectsViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const pendingScrollSlugRef = useRef<string | null>(null);

  // Derive unique categories from published projects
  const categories = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return ["ALL", ...Array.from(set)];
  }, [projects]);

  // Filter projects dynamically
  const filteredProjects = useMemo(() => {
    if (selectedCategory === "ALL") return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  const [isFilterSheetOpen, setIsFilterSheetOpen] = useState(false);

  const bottomSheetOptions: BottomSheetOption[] = useMemo(() => {
    return categories.map((cat) => ({
      id: cat,
      label: cat === "ALL" ? "All Categories" : cat,
    }));
  }, [categories]);

  // Filter-safe project selection
  const handleSelectProject = useCallback(
    (slug: string) => {
      const isCurrentlyVisible = filteredProjects.some((p) => p.slug === slug);
      if (isCurrentlyVisible) {
        scrollToTarget(`#project-${slug}`, { offset: 140, duration: 0.85 });
      } else {
        pendingScrollSlugRef.current = slug;
        setSelectedCategory("ALL");
      }
    },
    [filteredProjects]
  );

  // Execute scheduled scroll as soon as React renders the complete collection into the DOM
  useEffect(() => {
    const slug = pendingScrollSlugRef.current;
    if (!slug) return;

    const targetElement = document.getElementById(`project-${slug}`);
    if (targetElement) {
      pendingScrollSlugRef.current = null;
      scrollToTarget(`#project-${slug}`, { offset: 140, duration: 0.85 });
    }
  }, [filteredProjects]);

  return (
    <div className="pt-[calc(5rem+env(safe-area-inset-top,0px))] md:pt-28 pb-16">
      <Container size="reference">
        {/* Desktop Top Navigation & Total Projects Pill (>= md) */}
        <div className="hidden md:flex items-center justify-between gap-4 mb-6">
          <Link
            href="/portfolio#projects"
            className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--surf)] border border-[var(--line)] hover:border-[var(--acc)] text-xs font-medium text-[var(--sec)] hover:text-[var(--text)] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[var(--surf)] border border-[var(--line)] text-xs font-medium text-[var(--sec)]">
            <Layers className="w-3.5 h-3.5 text-[var(--text)]" />
            <span>Total Projects</span>
            <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full bg-[var(--acc-muted)] text-[var(--acc-text)] font-semibold text-[11px]">
              {projects.length}
            </span>
          </div>
        </div>

        {/* Editorial Heading (Mobile & Desktop) */}
        <div className="mb-5 md:mb-8">
          <div className="flex items-center justify-between gap-3 mb-2.5 md:mb-3">
            <h1 className="text-[clamp(32px,5vw,56px)] font-bold leading-[1.06] tracking-[-0.03em] text-[var(--text)] m-0">
              All <em className="not-italic text-gradient-accent">Projects.</em>
            </h1>

            {/* Mobile Total Projects Pill (< md) */}
            <div className="md:hidden inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--surf)] border border-[var(--line)] text-xs font-medium text-[var(--sec)] shrink-0">
              <Layers className="w-3.5 h-3.5 text-[var(--text)]" />
              <span className="text-[var(--text)] font-semibold">{projects.length}</span>
              <span>Projects</span>
            </div>
          </div>

          <p className="text-[14px] sm:text-[15px] text-[var(--sec)] max-w-2xl leading-[1.6] m-0">
            An overview of the applications, experiments, and engineering projects I&apos;ve built.
          </p>
        </div>

        {/* Unified Mobile Sticky Control Bar (< md): Docks cleanly below 4rem PortfolioNavbar */}
        <div className="md:hidden sticky top-[calc(4rem+env(safe-area-inset-top,0px))] z-30 py-3 -mx-4 sm:-mx-6 px-4 sm:px-6 mb-5 bg-[var(--bg)]/85 backdrop-blur-xl border-b border-[var(--line)]/60">
          <div className="flex items-center gap-2">
            <Link
              href="/portfolio#projects"
              aria-label="Back to Portfolio"
              title="Back to Portfolio"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-[var(--surf)] border border-[var(--line)] hover:border-[var(--acc)] text-[var(--text)] transition-colors shrink-0 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>

            {categories.length > 2 ? (
              <button
                type="button"
                onClick={() => setIsFilterSheetOpen(true)}
                className="flex-1 min-w-0 h-10 flex items-center justify-between px-3.5 rounded-full bg-[var(--surf)] border border-[var(--line)] text-xs text-[var(--text)] hover:border-[var(--acc)] transition-colors cursor-pointer active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                aria-label="Filter projects by category"
                aria-haspopup="dialog"
                aria-expanded={isFilterSheetOpen}
              >
                <div className="flex items-center gap-2 min-w-0 pr-1.5">
                  <ModernFilterIcon className="w-3.5 h-3.5 text-[var(--text)] shrink-0" />
                  <span className="font-medium text-[13px] text-[var(--text)] truncate">
                    {selectedCategory === "ALL" ? "Filter by Category" : selectedCategory}
                  </span>
                </div>
                <ModernChevronDownIcon className="w-4 h-4 text-[var(--text)] shrink-0" />
              </button>
            ) : (
              <div className="flex-1" />
            )}

            <ProjectNavSidebar
              mode="mobile"
              className="shrink-0"
              projects={projects}
              onSelectProject={handleSelectProject}
            />
          </div>
        </div>

        {/* Desktop Unified Sticky Control Bar (>= md): Category Filter Pills + Horizontal Project Quick-Jump */}
        <div className="hidden md:flex sticky top-[76px] z-30 items-center justify-between gap-4 rounded-[20px] bg-[var(--surf)]/90 backdrop-blur-xl border border-[var(--line)] px-4 py-2.5 mb-8 shadow-[0_8px_24px_rgba(0,0,0,0.08)] dark:shadow-[0_12px_32px_rgba(0,0,0,0.4)]">
          {/* Category Filter Pills (Zero Numbers) */}
          {categories.length > 2 && (
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 text-xs text-[var(--sec)] mr-1 shrink-0">
                <ModernFilterIcon className="w-3.5 h-3.5 text-[var(--text)]" />
                <span>Filter:</span>
              </span>
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap cursor-pointer transition-all border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] ${
                      isActive
                        ? "bg-[var(--text)] text-[var(--bg)] border-[var(--text)] font-semibold"
                        : "bg-[var(--surf-2)]/65 text-[var(--sec)] border-[var(--line)] hover:text-[var(--text)] hover:border-[var(--line-strong)]"
                    }`}
                  >
                    {cat === "ALL" ? "All Categories" : cat}
                  </button>
                );
              })}
            </div>
          )}

          {/* Divider */}
          <div className="hidden xl:block h-5 w-px bg-[var(--line)] shrink-0" />

          {/* Redesigned Horizontal Project Quick-Jump Bar */}
          <ProjectNavSidebar
            mode="desktop"
            projects={projects}
            onSelectProject={handleSelectProject}
          />
        </div>

        {/* Mobile Bottom Sheet Filter Dialog */}
        {categories.length > 2 && (
          <BottomSheet
            isOpen={isFilterSheetOpen}
            onClose={() => setIsFilterSheetOpen(false)}
            title="Filter Projects"
            description="Select a category to narrow the catalog"
            options={bottomSheetOptions}
            selectedId={selectedCategory}
            onSelect={(cat) => setSelectedCategory(cat)}
          />
        )}

        {/* Full-Width Project Collection List */}
        {filteredProjects.length > 0 ? (
          <div className="space-y-6 sm:space-y-8">
            {filteredProjects.map((project, idx) => (
              <div
                key={project.slug}
                id={`project-${project.slug}`}
                data-project-slug={project.slug}
                className="scroll-mt-36"
              >
                <ProjectCard
                  project={project}
                  index={idx}
                  priority={idx === 0}
                  showFeaturedBadge
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center rounded-[24px] bg-[var(--surf)] border border-[var(--line)] text-[var(--sec)] text-sm">
            No projects match the selected filter.
          </div>
        )}
      </Container>
    </div>
  );
}
