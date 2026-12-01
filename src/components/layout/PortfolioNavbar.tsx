"use client";

import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { CRMonogramSvg } from "@/components/brand/CRLogo";
import { Container } from "@/components/ui/Container";
import { Download, Menu, X } from "lucide-react";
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
  { id: "what-i-build", label: "What I Build", href: "#what-i-build" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

type SectionId = (typeof NAV_ITEMS)[number]["id"];

const SCROLL_OFFSET = 96;

export function PortfolioNavbar() {
  const [activeSection, setActiveSection] = useState<SectionId>("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
      const hash = window.location.hash.replace("#", "") as SectionId;
      if (NAV_ITEMS.some((item) => item.id === hash)) {
        setActiveSection(hash);
      } else if (window.scrollY < 120) {
        setActiveSection("hero");
      }
    };

    syncFromHash();

    const sectionElements = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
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

        let bestId: SectionId | null = null;
        let bestRatio = 0;

        for (const item of NAV_ITEMS) {
          const ratio = visibleRatios.get(item.id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = item.id;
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
    (e: React.MouseEvent<HTMLAnchorElement>, id: SectionId, href: string) => {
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

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);

    return () => {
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

      {/* Reference Sticky Full-Width 64px Navigation */}
      <nav
        aria-label="Primary Navigation"
        className="sticky top-0 z-50 border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] backdrop-blur-[14px] [-webkit-backdrop-filter:blur(14px)]"
      >
        <Container
          size="reference"
          className="flex items-center justify-between h-16 gap-4"
        >
          {/* Preserved CRLogo Monogram */}
          <Link
            href={isPortfolioPage ? "#hero" : "/portfolio"}
            onClick={handleLogoClick}
            aria-label="Chiranjeev Rastogi — Home"
            className="inline-flex items-center justify-center p-1 -ml-1 rounded-lg text-[var(--text)] hover:opacity-80 transition-opacity shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
          >
            <CRMonogramSvg size={30} />
          </Link>

          {/* Desktop Pill Navigation (> 900px) */}
          <div className="hidden min-[901px]:flex items-center gap-0.5">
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
                  className={`px-3 py-[7px] rounded-full text-[14px] whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] ${
                    isActive
                      ? "text-[var(--text)] bg-[var(--soft)] font-medium"
                      : "text-[var(--sec)] hover:text-[var(--text)] hover:bg-[var(--soft)]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Right Controls: ThemeToggle + Resume + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <ThemeToggle className="w-10 h-10 rounded-full border border-[var(--line)] bg-[var(--surf)] text-[var(--text)] hover:border-[var(--acc)]" />

            <a
              id="rs"
              href="/resume/Chiranjeev_Rastogi_Resume.pdf"
              download="Chiranjeev_Rastogi_Resume.pdf"
              className="hidden min-[901px]:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--text)] text-[var(--bg)] border border-[var(--text)] text-[14px] font-medium whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--acc)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
            >
              <Download className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>Resume</span>
            </a>

            <button
              ref={menuButtonRef}
              id="menu"
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={
                mobileMenuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              aria-expanded={mobileMenuOpen}
              aria-controls="portfolio-mobile-menu"
              className="min-[901px]:hidden inline-flex w-10 h-10 rounded-full border border-[var(--line)] bg-[var(--surf)] text-[var(--text)] items-center justify-center transition-colors hover:border-[var(--acc)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
            >
              {mobileMenuOpen ? (
                <X className="w-[18px] h-[18px]" strokeWidth={1.75} />
              ) : (
                <Menu className="w-[18px] h-[18px]" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </Container>
      </nav>

      {/* Mobile Drawer (<= 900px) */}
      {mobileMenuOpen && (
        <div
          ref={mobileDropdownRef}
          id="portfolio-mobile-menu"
          role="region"
          aria-label="Mobile Navigation"
          className="min-[901px]:hidden fixed inset-x-0 top-16 z-40 bg-[var(--bg)] border-b border-[var(--line)] px-5 pt-3 pb-5 flex flex-col gap-1 shadow-lg"
        >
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
                className={`flex items-center justify-between px-3 py-[13px] rounded-xl text-[16px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] ${
                  isActive
                    ? "text-[var(--text)] bg-[var(--soft)] font-medium"
                    : "text-[var(--sec)] hover:text-[var(--text)] hover:bg-[var(--soft)]"
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[var(--acc)]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}

          <div className="pt-2 mt-1 border-t border-[var(--line)]">
            <a
              href="/resume/Chiranjeev_Rastogi_Resume.pdf"
              download="Chiranjeev_Rastogi_Resume.pdf"
              className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-full bg-[var(--text)] text-[var(--bg)] text-[15px] font-medium transition-colors"
            >
              <Download className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Resume</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
