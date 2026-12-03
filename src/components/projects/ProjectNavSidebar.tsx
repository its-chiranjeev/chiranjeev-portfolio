"use client";

import React, {
  useEffect,
  useRef,
  useState,
  useCallback,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import { Compass } from "lucide-react";
import { ModernCloseIcon, ModernProjectsNavIcon } from "@/components/ui/icons";
import { ProjectCaseStudy } from "@/types/project";
import { scrollToTarget } from "@/lib/smoothScroll";
import { cn } from "@/lib/utils";

export interface ProjectNavSidebarProps {
  projects: ProjectCaseStudy[];
  activeSlug?: string;
  onSelectProject?: (slug: string) => void;
  className?: string;
  mode?: "all" | "mobile" | "desktop";
}

const emptySubscribe = () => () => {};

export function ProjectNavSidebar({
  projects,
  activeSlug: controlledActiveSlug,
  onSelectProject,
  className,
  mode = "all",
}: ProjectNavSidebarProps) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  // Sort projects strictly by order
  const sortedProjects = React.useMemo(() => {
    return [...projects].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  }, [projects]);

  // Internal scroll-spy active slug
  const [scrollSpySlug, setScrollSpySlug] = useState<string>(
    controlledActiveSlug || sortedProjects[0]?.slug || ""
  );

  const activeSlug = controlledActiveSlug || scrollSpySlug;

  // Mobile drawer states
  const [isMobileOpen, setIsMobileOpen] = useState<boolean>(false);
  const [isMobileVisible, setIsMobileVisible] = useState<boolean>(false);

  const previousActiveElement = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const isManualScrollingRef = useRef<boolean>(false);
  const currentActiveSlugRef = useRef<string>(activeSlug);
  const visibleEntriesRef = useRef<Map<string, IntersectionObserverEntry>>(
    new Map()
  );

  useEffect(() => {
    currentActiveSlugRef.current = activeSlug;
  }, [activeSlug]);

  // IntersectionObserver scroll-spy targeting directory cards
  useEffect(() => {
    const cards = document.querySelectorAll<HTMLElement>("[data-project-slug]");
    if (!cards.length) return;

    const visibleEntries = visibleEntriesRef.current;

    const observer = new IntersectionObserver(
      (entries) => {
        if (isManualScrollingRef.current) return;

        entries.forEach((entry) => {
          const slug = entry.target.getAttribute("data-project-slug");
          if (slug) {
            if (entry.isIntersecting) {
              visibleEntries.set(slug, entry);
            } else {
              visibleEntries.delete(slug);
            }
          }
        });

        let bestSlug: string | null = null;
        let maxRatio = -1;

        visibleEntries.forEach((entry, slug) => {
          if (entry.intersectionRatio > maxRatio) {
            maxRatio = entry.intersectionRatio;
            bestSlug = slug;
          }
        });

        if (bestSlug && bestSlug !== currentActiveSlugRef.current) {
          setScrollSpySlug(bestSlug);
        }
      },
      {
        rootMargin: "-140px 0px -35% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    cards.forEach((card) => observer.observe(card));

    return () => {
      observer.disconnect();
      visibleEntries.clear();
    };
  }, [projects]);

  const handleOpenMobile = useCallback(() => {
    previousActiveElement.current = document.activeElement as HTMLElement;
    setIsMobileOpen(true);
    requestAnimationFrame(() => {
      setIsMobileVisible(true);
    });
  }, []);

  const handleCloseMobile = useCallback(() => {
    setIsMobileVisible(false);
    setTimeout(() => {
      setIsMobileOpen(false);
      previousActiveElement.current?.focus();
    }, 300);
  }, []);

  useEffect(() => {
    if (!isMobileOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleCloseMobile();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      clearTimeout(focusTimer);
    };
  }, [isMobileOpen, handleCloseMobile]);

  const handleProjectClick = useCallback(
    (e: React.MouseEvent, slug: string) => {
      e.preventDefault();
      isManualScrollingRef.current = true;
      setScrollSpySlug(slug);

      if (onSelectProject) {
        onSelectProject(slug);
      } else {
        scrollToTarget(`#project-${slug}`, { offset: 140, duration: 0.85 });
      }

      setTimeout(() => {
        isManualScrollingRef.current = false;
      }, 1000);

      if (isMobileOpen) {
        handleCloseMobile();
      }
    },
    [onSelectProject, isMobileOpen, handleCloseMobile]
  );

  return (
    <div className={cn(mode === "mobile" ? "w-auto" : "w-auto", className)}>
      {/* 1. MOBILE ICON-ONLY TRIGGER (< md) */}
      {mode !== "desktop" && (
        <div className="block md:hidden">
          <button
            type="button"
            onClick={handleOpenMobile}
            aria-expanded={isMobileOpen}
            aria-controls="mobile-project-nav-drawer"
            aria-label="Open project navigation"
            title="Project navigation"
            className="w-10 h-10 flex items-center justify-center rounded-full bg-[var(--surf)] border border-[var(--line)] hover:border-[var(--acc)] text-[var(--text)] transition-colors cursor-pointer active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
          >
            <ModernProjectsNavIcon className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* 2. DESKTOP HORIZONTAL QUICK-JUMP NAV (>= md) */}
      {mode !== "mobile" && (
        <nav
          aria-label="Project Quick Jump Navigation"
          className="hidden md:flex items-center flex-wrap gap-1.5"
        >
          <span className="inline-flex items-center gap-1.5 text-xs text-[var(--sec)] mr-1 shrink-0">
            <Compass className="w-3.5 h-3.5 text-[var(--text)]" />
            <span>Jump to:</span>
          </span>

          {sortedProjects.map((project) => {
            const isActive = project.slug === activeSlug;
            return (
              <button
                key={project.slug}
                type="button"
                onClick={(e) => handleProjectClick(e, project.slug)}
                aria-label={`Jump to ${project.title}`}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-200 border cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]",
                  isActive
                    ? "bg-[var(--acc-muted)] border-[var(--acc)]/45 text-[var(--text)] font-semibold"
                    : "bg-[var(--surf-2)]/65 border-[var(--line)] text-[var(--sec)] hover:text-[var(--text)] hover:border-[var(--line-strong)]"
                )}
              >
                <span
                  className={cn(
                    "w-1.5 h-1.5 rounded-full shrink-0 transition-colors",
                    isActive ? "bg-[var(--acc2)]" : "bg-[var(--sec)]/40"
                  )}
                />
                <span>{project.title}</span>
              </button>
            );
          })}
        </nav>
      )}

      {/* 3. MOBILE SLIDE-OVER DRAWER (< md) */}
      {mode !== "desktop" &&
        isClient &&
        isMobileOpen &&
        createPortal(
          <div className="fixed inset-0 z-50 overflow-hidden md:hidden">
            {/* Backdrop */}
            <div
              className={cn(
                "fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300",
                isMobileVisible ? "opacity-100" : "opacity-0 pointer-events-none"
              )}
              onClick={handleCloseMobile}
              aria-hidden="true"
            />

            {/* Slide-over Drawer (From Left) */}
            <div
              id="mobile-project-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Project Directory Navigation"
              className={cn(
                "fixed top-0 bottom-0 left-0 w-[84%] max-w-xs bg-[var(--surf)] border-r border-[var(--line)] shadow-2xl flex flex-col transition-transform duration-300 ease-out z-10",
                isMobileVisible ? "translate-x-0" : "-translate-x-full"
              )}
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between p-4 border-b border-[var(--line)]">
                <div className="flex items-center gap-2">
                  <ModernProjectsNavIcon className="w-4 h-4 text-[var(--text)]" />
                  <h3 className="text-xs font-bold tracking-wider text-[var(--text)] uppercase">
                    Projects
                  </h3>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={handleCloseMobile}
                  className="p-1.5 rounded-full text-[var(--sec)] hover:text-[var(--text)] hover:bg-[var(--surf-2)] transition-colors focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:outline-none cursor-pointer"
                  aria-label="Close project navigation drawer"
                >
                  <ModernCloseIcon className="w-4 h-4" />
                </button>
              </div>

              {/* Drawer Project List */}
              <div className="flex-1 overflow-y-auto p-3 space-y-2">
                {sortedProjects.map((project) => {
                  const isActive = project.slug === activeSlug;

                  return (
                    <button
                      key={project.slug}
                      type="button"
                      onClick={(e) => handleProjectClick(e, project.slug)}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "w-full flex items-center gap-3 p-3.5 rounded-2xl text-left transition-all duration-200 border active:scale-[0.99] focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:outline-none cursor-pointer",
                        isActive
                          ? "bg-[var(--acc-muted)] border-[var(--acc)]/45 text-[var(--text)]"
                          : "bg-[var(--surf-2)]/60 border-[var(--line)] text-[var(--sec)] hover:text-[var(--text)] hover:border-[var(--line-strong)]"
                      )}
                    >
                      <span
                        className={cn(
                          "w-2 h-2 rounded-full shrink-0 transition-colors",
                          isActive ? "bg-[var(--acc2)]" : "bg-[var(--sec)]/40"
                        )}
                      />

                      <div className="flex-1 min-w-0">
                        <span
                          className={cn(
                            "block text-sm font-semibold truncate",
                            isActive ? "text-[var(--acc)]" : "text-[var(--text)]"
                          )}
                        >
                          {project.title}
                        </span>
                        <p className="text-xs text-[var(--sec)] truncate mt-0.5">
                          {project.role}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Drawer Footer */}
              <div className="p-4 border-t border-[var(--line)] bg-[var(--surf-2)]/40 text-center">
                <p className="text-[11px] text-[var(--sec)]">
                  Select a project to jump directly to its card
                </p>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
