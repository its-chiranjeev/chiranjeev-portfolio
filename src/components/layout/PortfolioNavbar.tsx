"use client";

import { HalfCircleThemeIcon, ThemeToggle } from "@/components/theme/ThemeToggle";
import { useTheme } from "@/components/theme/ThemeProvider";
import { CRMonogramSvg } from "@/components/brand/CRLogo";
import { ArrowUpRight } from "lucide-react";
import { ModernCloseIcon, ModernMenuIcon } from "@/components/ui/icons";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { scrollToTarget, useHashScroll } from "@/lib/smoothScroll";

const NAV_ITEMS = [
  { id: "hero", label: "Home", href: "#hero" },
  { id: "about", label: "About", href: "#about" },
  { id: "stack", label: "Stack", href: "#stack" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "services", label: "Services", href: "#services" },
] as const;

type SectionId = (typeof NAV_ITEMS)[number]["id"];
type ScrollTargetId = SectionId | "contact";
const OBSERVED_SECTION_IDS: readonly ScrollTargetId[] = [
  ...NAV_ITEMS.map((item) => item.id),
  "contact",
];

const SCROLL_OFFSET = 96;

export function PortfolioNavbar() {
  const [activeSection, setActiveSection] = useState<ScrollTargetId>("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  const progressBarRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileDropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();

  const isPortfolioPage = pathname === "/portfolio" || pathname === "/";

  // Support direct navigation to existing hash URLs on mount / hashchange
  useHashScroll();

  // Top scroll-progress indicator (#bar) without React re-renders
  useEffect(() => {
    const updateProgress = () => {
      const bar = progressBarRef.current;
      if (!bar) return;
      const doc = document.documentElement;
      const scrollable = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100));
      bar.style.width = `${pct}%`;
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [pathname]);

  // Scroll-spy using IntersectionObserver + top-of-page & hash/history sync
  useEffect(() => {
    if (!isPortfolioPage) return;

    const syncFromHash = () => {
      const hash = window.location.hash.replace("#", "") as ScrollTargetId;
      if (OBSERVED_SECTION_IDS.includes(hash)) {
        setActiveSection(hash);
      } else if (window.scrollY < 120) {
        setActiveSection("hero");
      }
    };

    syncFromHash();

    const sectionElements = OBSERVED_SECTION_IDS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sectionElements.length === 0) return;

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleRatios.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0
          );
        }

        if (window.scrollY < 100) {
          setActiveSection("hero");
          return;
        }

        let bestId: ScrollTargetId | null = null;
        let bestRatio = 0;

        for (const id of OBSERVED_SECTION_IDS) {
          const ratio = visibleRatios.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }

        if (bestId) {
          setActiveSection(bestId);
        }
      },
      {
        rootMargin: "-96px 0px -45% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75],
      }
    );

    for (const el of sectionElements) {
      observer.observe(el);
    }

    const handleScrollTop = () => {
      if (window.scrollY < 100) {
        setActiveSection("hero");
      }
    };

    window.addEventListener("scroll", handleScrollTop, { passive: true });
    window.addEventListener("hashchange", syncFromHash);
    window.addEventListener("popstate", syncFromHash);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollTop);
      window.removeEventListener("hashchange", syncFromHash);
      window.removeEventListener("popstate", syncFromHash);
    };
  }, [isPortfolioPage]);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, id: ScrollTargetId, href: string) => {
      if (isPortfolioPage) {
        e.preventDefault();
        setActiveSection(id);
        setMobileMenuOpen(false);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            scrollToTarget(href, {
              offset: SCROLL_OFFSET,
              duration: 0.8,
              ease: "power2.out",
              updateHash: true,
            });
          });
        });
      } else {
        e.preventDefault();
        setMobileMenuOpen(false);
        router.push(`/portfolio${href}`);
      }
    },
    [isPortfolioPage, router]
  );

  const handleLogoClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (isPortfolioPage) {
        e.preventDefault();
        setActiveSection("hero");
        setMobileMenuOpen(false);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            scrollToTarget("#hero", {
              offset: SCROLL_OFFSET,
              duration: 0.8,
              ease: "power2.out",
              updateHash: true,
            });
          });
        });
      }
    },
    [isPortfolioPage]
  );

  // Close mobile menu on Escape and outside-click
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        mobileDropdownRef.current &&
        !mobileDropdownRef.current.contains(target) &&
        menuButtonRef.current &&
        !menuButtonRef.current.contains(target)
      ) {
        setMobileMenuOpen(false);
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Top Scroll-Progress Indicator */}
      <div
        id="bar"
        ref={progressBarRef}
        aria-hidden="true"
        className="fixed top-0 left-0 h-[3px] w-0 bg-[var(--acc)] z-[60] pointer-events-none"
      />

      {/* Mobile & Tablet Frosted Header Bar (< 1024px) connecting CR monogram & hamburger */}
      <div
        aria-hidden="true"
        className={`lg:hidden fixed top-0 inset-x-0 z-40 h-[calc(4rem+env(safe-area-inset-top,0px))] bg-[var(--bg)]/85 backdrop-blur-xl pointer-events-none ${isPortfolioPage ? "border-b border-[var(--line)]/60" : ""
          }`}
      />

      {/* Standalone Far-Left CR Monogram (Reference B Screenshot) */}
      <Link
        href={isPortfolioPage ? "#hero" : "/portfolio"}
        onClick={handleLogoClick}
        aria-label="Chiranjeev Rastogi — Home"
        className="fixed top-[calc(1rem+env(safe-area-inset-top,0px))] sm:top-[calc(1.25rem+env(safe-area-inset-top,0px))] left-4 sm:left-6 z-50 inline-flex items-center justify-center p-1 rounded-lg text-[var(--text)] hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
      >
        <CRMonogramSvg size={30} />
      </Link>

      {/* Desktop Centered Floating Glass Pill Navbar (>= 1024px, Reference B Screenshot) */}
      <nav
        aria-label="Primary Navigation"
        className="hidden lg:flex fixed top-[calc(1rem+env(safe-area-inset-top,0px))] sm:top-[calc(1.25rem+env(safe-area-inset-top,0px))] left-1/2 -translate-x-1/2 z-50 items-center gap-2 xl:gap-4 px-3 xl:px-4 py-1.5 rounded-full bg-[var(--surf)]/85 backdrop-blur-md border border-[var(--line)] shadow-[0_8px_28px_rgba(0,0,0,0.16)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.45)] max-w-[calc(100vw-136px)]"
      >
        <div className="flex items-center gap-0.5 xl:gap-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive = isPortfolioPage && activeSection === item.id;
            const targetHref = isPortfolioPage
              ? item.href
              : `/portfolio${item.href}`;
            return (
              <a
                key={item.id}
                href={targetHref}
                onClick={(e) => handleNavClick(e, item.id, item.href)}
                aria-current={isActive ? "location" : undefined}
                className={`relative px-2 xl:px-3 py-1.5 text-xs xl:text-[13px] font-medium whitespace-nowrap transition-colors rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] ${isActive
                  ? "text-[var(--text)] after:absolute after:bottom-0.5 after:inset-x-2 xl:after:inset-x-3 after:h-[2px] after:bg-[#3B82F6] after:rounded-full"
                  : "text-[var(--sec)] hover:text-[var(--text)]"
                  }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Vertical Divider */}
        <div className="h-4 w-px bg-[var(--line)] shrink-0" />

        {/* Right Controls: Theme Toggle + Let's Talk Pill */}
        <div className="flex items-center gap-2 shrink-0">
          <ThemeToggle className="w-9 h-9 rounded-full border border-[var(--line)] bg-[var(--surf-2)]/70 text-[var(--sec)] hover:text-[var(--text)] hover:border-[var(--line-strong)]" />

          <a
            id="lets-talk"
            href={isPortfolioPage ? "#contact" : "/portfolio#contact"}
            onClick={(e) => handleNavClick(e, "contact", "#contact")}
            className="glow-border-pill group inline-flex items-center gap-1.5 px-4 py-1.5 min-h-[36px] rounded-full bg-[var(--surf-2)] text-[var(--text)] border border-[var(--line)] text-xs font-medium whitespace-nowrap transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight
              className="w-3.5 h-3.5 shrink-0 text-[var(--acc)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={2}
              aria-hidden="true"
            />
          </a>
        </div>
      </nav>

      {/* Mobile & Tablet Compact Floating Hamburger (< 1024px) */}
      <div className="lg:hidden fixed top-[calc(1rem+env(safe-area-inset-top,0px))] right-4 z-50 flex flex-col items-end">
        <button
          ref={menuButtonRef}
          id="menu"
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={
            mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={mobileMenuOpen}
          aria-controls="portfolio-mobile-menu"
          className="w-10 h-10 rounded-full flex items-center justify-center bg-[var(--surf)]/90 backdrop-blur-md border border-[var(--line)] shadow-[0_8px_28px_rgba(0,0,0,0.16)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.45)] text-[var(--text)] hover:border-[var(--line-strong)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
        >
          {mobileMenuOpen ? (
            <ModernCloseIcon className="w-5 h-5" />
          ) : (
            <ModernMenuIcon className="w-5 h-5" />
          )}
        </button>

        {/* Full-Screen Right-to-Left Mobile & Tablet Drawer */}
        {mobileMenuOpen && (
          <div
            ref={mobileDropdownRef}
            id="portfolio-mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className="fixed inset-0 z-[70] bg-[var(--bg)] flex flex-col justify-between px-5 pt-[calc(1rem+env(safe-area-inset-top,0px))] pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))] overflow-y-auto mobile-drawer-enter motion-reduce:animate-none"
          >
            {/* Top Bar: CR Monogram + Close Button */}
            <div className="flex items-center justify-between">
              <Link
                href={isPortfolioPage ? "#hero" : "/portfolio"}
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  handleLogoClick(e);
                }}
                aria-label="Chiranjeev Rastogi — Home"
                className="inline-flex items-center justify-center p-1 rounded-lg text-[var(--text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                <CRMonogramSvg size={30} />
              </Link>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="w-10 h-10 rounded-full border border-[var(--line)] bg-[var(--surf)] flex items-center justify-center text-[var(--text)] hover:border-[var(--acc)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                <ModernCloseIcon className="w-5 h-5" />
              </button>
            </div>

            {/* Vertical Top-to-Bottom Navigation Links */}
            <nav aria-label="Mobile sections" className="my-auto py-6 space-y-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = isPortfolioPage && activeSection === item.id;
                const targetHref = isPortfolioPage
                  ? item.href
                  : `/portfolio${item.href}`;
                return (
                  <a
                    key={item.id}
                    href={targetHref}
                    onClick={(e) => handleNavClick(e, item.id, item.href)}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex items-center justify-between px-4 py-3 min-h-[48px] rounded-2xl text-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] ${isActive
                      ? "bg-[var(--soft)] text-[var(--text)] border-l-2 border-[#3B82F6]"
                      : "text-[var(--sec)] hover:text-[var(--text)] hover:bg-[var(--surf)]"
                      }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className="w-2 h-2 rounded-full bg-[#3B82F6] shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Bottom Controls: Theme (full-row clickable) + Resume */}
            <div className="pt-4 border-t border-[var(--line)] space-y-3">
              <button
                type="button"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const hasPointerOrigin = e.clientX !== 0 || e.clientY !== 0;
                  const x = hasPointerOrigin ? e.clientX : rect.left + rect.width / 2;
                  const y = hasPointerOrigin ? e.clientY : rect.top + rect.height / 2;
                  setMobileMenuOpen(false);
                  setTheme(resolvedTheme === "dark" ? "light" : "dark", { x, y });
                }}
                aria-label={`Switch to ${resolvedTheme === "dark" ? "light" : "dark"} mode`}
                className="flex items-center justify-between w-full px-4 py-2 min-h-[48px] rounded-2xl bg-[var(--surf)] border border-[var(--line)] hover:border-[var(--acc)] text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                <span className="text-sm font-medium text-[var(--text)]">
                  Theme
                </span>
                <span className="w-9 h-9 rounded-full border border-[var(--line)] bg-[var(--surf-2)] text-[var(--text)] flex items-center justify-center shrink-0">
                  <HalfCircleThemeIcon isDark={resolvedTheme === "dark"} />
                </span>
              </button>

              <a
                href={isPortfolioPage ? "#contact" : "/portfolio#contact"}
                onClick={(e) => handleNavClick(e, "contact", "#contact")}
                className="glow-border-pill group flex items-center justify-center gap-2 w-full px-4 py-3 min-h-[48px] rounded-2xl bg-[var(--surf-2)] text-[var(--text)] border border-[var(--line)] text-base font-medium transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight
                  className="w-4 h-4 shrink-0 text-[var(--acc)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
