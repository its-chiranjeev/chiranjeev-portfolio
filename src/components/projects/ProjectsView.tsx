"use client";

import { Container } from "@/components/ui/Container";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectNavSidebar } from "@/components/projects/ProjectNavSidebar";
import { ProjectCaseStudy } from "@/types/project";
import { scrollToTarget } from "@/lib/smoothScroll";
import { ArrowLeft, ChevronDown, Filter, FolderGit2, Layers, Terminal } from "lucide-react";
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

  const currentCount = useMemo(() => {
    return selectedCategory === "ALL"
      ? projects.length
      : projects.filter((p) => p.category === selectedCategory).length;
  }, [projects, selectedCategory]);

  const bottomSheetOptions: BottomSheetOption[] = useMemo(() => {
    return categories.map((cat) => {
      const count =
        cat === "ALL"
          ? projects.length
          : projects.filter((p) => p.category === cat).length;
      return {
        id: cat,
        label: cat === "ALL" ? "All Categories" : cat,
        count,
      };
    });
  }, [categories, projects]);

  // Filter-safe project selection
  const handleSelectProject = useCallback(
    (slug: string) => {
      const isCurrentlyVisible = filteredProjects.some((p) => p.slug === slug);
      if (isCurrentlyVisible) {
        scrollToTarget(`#project-${slug}`, { offset: 80, duration: 0.85 });
      } else {
        // If hidden by current category filter, reset filter to "ALL"
        // and record the target slug in ref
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
      scrollToTarget(`#project-${slug}`, { offset: 80, duration: 0.85 });
    }
  }, [filteredProjects]);

  return (
    <div className="pt-0 md:pt-28 pb-16">
      <Container size="wide">
        {/* Desktop Navigation Breadcrumb (>= md) */}
        <div className="hidden md:flex mb-8 items-center justify-between">
          <Link
            href="/portfolio#projects"
            className="inline-flex items-center gap-2 text-xs font-mono text-[var(--sec)] hover:text-[var(--acc)] transition-colors py-1"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Main Portfolio</span>
          </Link>

          <span className="text-[11px] font-mono text-[var(--sec)] inline-flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-[var(--acc)]" />
            <span>Total Projects: {projects.length}</span>
          </span>
        </div>

        {/* Desktop Header Block (>= md) */}
        <div className="hidden md:block mb-10 border-b border-[var(--line)] pb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--surf)] border border-[var(--line)] text-[11px] font-mono text-[var(--acc)] mb-4">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Curated Project Catalog</span>
          </div>

          <h1 className="text-[clamp(34px,5vw,56px)] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--text)] mb-4">
            All <em className="not-italic text-gradient-accent">Projects.</em>
          </h1>

          <p className="text-sm sm:text-base text-[var(--sec)] max-w-2xl leading-relaxed mb-6">
            An overview of the applications, experiments, and engineering projects I&apos;ve built.
          </p>

          {/* Quick Metrics Bar */}
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[var(--sec)]">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--surf)] border border-[var(--line)]">
              <span className="w-2 h-2 rounded-full bg-[var(--acc2)]" />
              <span>Published Projects:</span>
              <strong className="text-[var(--text)] font-semibold">{projects.length}</strong>
            </span>

            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--surf)] border border-[var(--line)]">
              <span>Featured Highlights:</span>
              <strong className="text-[var(--acc)] font-semibold">
                {projects.filter((p) => p.featured).length}
              </strong>
            </span>
          </div>
        </div>

        {/* Main Content Layout: Collapsible Sidebar + Complete Projects Directory */}
        <div className="flex flex-col md:flex-row items-start gap-8 lg:gap-10">
          {/* Desktop Sticky Navigation Sidebar (>= md) */}
          <div className="hidden md:block md:w-auto shrink-0 md:sticky md:top-24 md:self-start z-20">
            <ProjectNavSidebar
              mode="desktop"
              projects={projects}
              onSelectProject={handleSelectProject}
            />
          </div>

          {/* Directory Content Column: Category Filters Bar + Projects Collection */}
          <div className="flex-1 min-w-0 w-full">
            {/* Category Filters Bar */}
            {categories.length > 2 ? (
              <>
                {/* Mobile Unified Sticky Header Bar (Below sm): Back Arrow + Filter Pill + Project Nav Icon */}
                <div className="sm:hidden sticky top-0 z-30 pt-[calc(4.25rem+env(safe-area-inset-top,0px))] pb-3 -mx-4 px-4 mb-5 bg-[var(--bg)]/88 backdrop-blur-xl border-b border-[var(--line)]/70 shadow-[0_8px_24px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_28px_rgba(0,0,0,0.32)]">
                  <div className="flex items-center gap-2">
                    <Link
                      href="/portfolio#projects"
                      aria-label="Back to Main Portfolio"
                      title="Back to Main Portfolio"
                      className="w-11 h-11 flex items-center justify-center rounded-full bg-[var(--surf)] border border-[var(--line)] hover:border-[var(--acc)] text-[var(--sec)] hover:text-[var(--acc)] transition-colors shrink-0 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => setIsFilterSheetOpen(true)}
                      className="flex-1 min-w-0 h-11 flex items-center justify-between px-3.5 rounded-full bg-[var(--surf)] border border-[var(--line)] text-xs font-mono text-[var(--text)] hover:border-[var(--acc)] transition-colors cursor-pointer active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                      aria-label="Filter projects by category"
                      aria-haspopup="dialog"
                      aria-expanded={isFilterSheetOpen}
                    >
                      <div className="flex items-center gap-2 min-w-0 pr-1.5">
                        <Filter className="w-3.5 h-3.5 text-[var(--acc)] shrink-0" />
                        <span className="font-semibold text-[13px] text-[var(--text)] truncate">
                          {selectedCategory === "ALL" ? "All Categories" : selectedCategory}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full font-mono bg-[var(--surf-2)] text-[var(--sec)] border border-[var(--line)] shrink-0">
                          {currentCount}
                        </span>
                      </div>
                      <ChevronDown className="w-4 h-4 text-[var(--sec)] shrink-0" />
                    </button>
                    <ProjectNavSidebar
                      mode="mobile"
                      className="shrink-0"
                      projects={projects}
                      onSelectProject={handleSelectProject}
                    />
                  </div>
                </div>

                {/* Desktop & Tablet Category Filters Bar (sm and Above) */}
                <div className="hidden sm:flex sm:items-center gap-3 mb-8 max-md:sticky max-md:top-0 max-md:z-30 max-md:pt-[calc(4.25rem+env(safe-area-inset-top,0px))] max-md:pb-3 max-md:-mx-6 max-md:px-6 max-md:bg-[var(--bg)]/88 max-md:backdrop-blur-xl max-md:border-b max-md:border-[var(--line)]/70">
                  <Link
                    href="/portfolio#projects"
                    aria-label="Back to Main Portfolio"
                    title="Back to Main Portfolio"
                    className="md:hidden w-10 h-10 flex items-center justify-center rounded-full bg-[var(--surf)] border border-[var(--line)] hover:border-[var(--acc)] text-[var(--sec)] hover:text-[var(--acc)] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </Link>
                  <span className="text-xs font-mono text-[var(--sec)] flex items-center gap-1.5 shrink-0">
                    <Filter className="w-3.5 h-3.5 text-[var(--acc)]" />
                    <span>Filter:</span>
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    {categories.map((cat) => {
                      const count =
                        cat === "ALL"
                          ? projects.length
                          : projects.filter((p) => p.category === cat).length;
                      const isActive = selectedCategory === cat;

                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setSelectedCategory(cat)}
                          className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono whitespace-nowrap cursor-pointer transition-all border ${
                            isActive
                              ? "bg-[var(--text)] text-[var(--bg)] border-[var(--text)] font-semibold"
                              : "bg-[var(--surf)] text-[var(--sec)] border-[var(--line)] hover:text-[var(--text)] hover:border-[var(--line-strong)]"
                          }`}
                        >
                          <span>{cat === "ALL" ? "All Categories" : cat}</span>
                          <span
                            className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                              isActive
                                ? "bg-[var(--bg)]/15 text-[var(--bg)] font-semibold"
                                : "bg-[var(--surf-2)] text-[var(--sec)]"
                            }`}
                          >
                            {count}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <ProjectNavSidebar
                    mode="mobile"
                    className="md:hidden shrink-0 ml-auto"
                    projects={projects}
                    onSelectProject={handleSelectProject}
                  />
                </div>

                {/* Mobile Bottom Sheet Filter Dialog */}
                <BottomSheet
                  isOpen={isFilterSheetOpen}
                  onClose={() => setIsFilterSheetOpen(false)}
                  title="Filter Projects"
                  description="Select a category to narrow the catalog"
                  options={bottomSheetOptions}
                  selectedId={selectedCategory}
                  onSelect={(cat) => setSelectedCategory(cat)}
                />
              </>
            ) : (
              <div className="md:hidden mb-6">
                <ProjectNavSidebar
                  mode="mobile"
                  projects={projects}
                  onSelectProject={handleSelectProject}
                />
              </div>
            )}

            {/* Project Collection List */}
            {filteredProjects.length > 0 ? (
              <div className="space-y-6 sm:space-y-8">
                {filteredProjects.map((project, idx) => (
                  <div
                    key={project.slug}
                    id={`project-${project.slug}`}
                    data-project-slug={project.slug}
                    className="scroll-mt-24 sm:scroll-mt-28"
                  >
                    <ProjectCard
                      project={project}
                      index={idx}
                      priority={idx === 0}
                      showFeaturedBadge={true}
                    />
                  </div>
                ))}
              </div>
            ) : (
              /* Empty State */
              <div className="p-12 text-center rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] max-w-xl mx-auto my-12">
                <div className="w-12 h-12 rounded-xl bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] flex items-center justify-center mx-auto mb-4 text-[var(--text-tertiary)]">
                  <Layers className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">
                  No Projects Found
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] mb-6">
                  No published projects currently match the selected category.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedCategory("ALL")}
                  className="px-4 py-2 rounded-lg bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--accent-lime)] hover:border-[var(--accent-lime)] transition-colors"
                >
                  Reset Category Filter
                </button>
              </div>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}
