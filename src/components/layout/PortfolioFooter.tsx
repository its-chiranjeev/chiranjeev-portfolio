"use client";

import type React from "react";
import { Container } from "@/components/ui/Container";
import { CRFullLogo } from "@/components/brand/CRLogo";
import { getSiteConfig } from "@/lib/content";
import { scrollToTarget } from "@/lib/smoothScroll";
import { ArrowUp } from "lucide-react";
import Link from "next/link";

interface PortfolioFooterProps {
  isPortfolioPage?: boolean;
}

export function PortfolioFooter({
  isPortfolioPage = false,
}: PortfolioFooterProps) {
  const currentYear = new Date().getFullYear();
  const site = getSiteConfig();
  const basePath = isPortfolioPage ? "" : "/portfolio";

  const handleReturnToTop = () => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (isPortfolioPage) {
      scrollToTarget("#hero", {
        offset: 96,
        duration: reducedMotion ? 0 : 0.85,
        ease: "power2.inOut",
        updateHash: true,
      });
    } else {
      window.scrollTo({
        top: 0,
        behavior: reducedMotion ? "auto" : "smooth",
      });
    }
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    if (isPortfolioPage) {
      e.preventDefault();
      scrollToTarget(sectionId, {
        offset: 96,
        duration: 0.85,
        ease: "power2.inOut",
        updateHash: true,
      });
    }
  };

  const navigateLinks = [
    { label: "Home", href: "#hero" },
    { label: "About", href: "#about" },
    { label: "Stack", href: "#stack" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ] as const;

  const socialLinks = [
    {
      name: "GitHub",
      href: site.socials.github,
      external: true,
      icon: (
        <>
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </>
      ),
    },
    {
      name: "LinkedIn",
      href: site.socials.linkedin,
      external: true,
      icon: (
        <>
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </>
      ),
    },
    {
      name: "X",
      href: site.socials.x,
      external: true,
      icon: (
        <>
          <path d="M4 4l11.7 16H20L8.3 4z" />
          <path d="M4 20l6.8-6.8M13.2 10.8 20 4" />
        </>
      ),
    },
    {
      name: "Instagram",
      href:
        site.socials.instagram || "https://www.instagram.com/its.chiranjeev/",
      external: true,
      icon: (
        <>
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <path d="M16 11.4A4 4 0 1 1 12.6 8 4 4 0 0 1 16 11.4z" />
          <path d="M17.5 6.5h.01" />
        </>
      ),
    },
    {
      name: "LeetCode",
      href:
        site.socials.leetcode || "https://leetcode.com/u/its_chiranjeev11/",
      external: true,
      icon: <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />,
    },
    {
      name: "Email",
      href: site.socials.email,
      external: false,
      icon: (
        <>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-10 5L2 7" />
        </>
      ),
    },
  ];

  const navLinkClass =
    "inline-flex items-center py-1 text-[14.5px] text-[var(--sec)] hover:text-[var(--text)] hover:translate-x-0.5 motion-reduce:transform-none transition-[color,transform] duration-200 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]";

  return (
    <footer className="relative z-10 border-t border-[var(--line)] bg-[var(--surf)]/85 backdrop-blur-sm pt-14 pb-8 sm:pt-16 sm:pb-10 overflow-x-clip">
      <Container size="reference">
        {/* Top Editorial Composition: Brand Left, Two Differentiated Nav Columns Right */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.9fr] gap-10 lg:gap-16 items-start">
          {/* Brand Area */}
          <div
            data-reveal=""
            data-reveal-dir="left"
            className="flex flex-col items-start max-w-md"
          >
            <CRFullLogo size={30} />

            <p className="mt-4 mb-2 text-[15px] text-[var(--text)]/90 leading-[1.6]">
              Building thoughtful digital products and reliable software systems.
            </p>
            <p className="m-0 mb-6 text-[13px] text-[var(--sec)]">
              {site.location}
            </p>

            {/* Social Links */}
            <div className="flex flex-wrap gap-2.5">
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  aria-label={item.name}
                  title={item.name}
                  className="w-9 h-9 rounded-full border border-[var(--line)] bg-[var(--bg)]/60 text-[var(--sec)] hover:text-[var(--text)] hover:border-[var(--line-strong)] hover:-translate-y-0.5 motion-reduce:transform-none inline-flex items-center justify-center transition-[color,border-color,transform] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                >
                  <svg
                    className="w-[16px] h-[16px] fill-none stroke-current stroke-[1.75]"
                    viewBox="0 0 24 24"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Groups: Side-by-Side on tablet/mobile >= 380px, stacked cleanly on < 380px */}
          <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-8 sm:gap-12 w-full">
            {/* Group 1: Navigate */}
            <nav
              aria-label="Navigate"
              data-reveal=""
              data-reveal-dir="right"
              className="flex flex-col items-start"
            >
              <h2 className="m-0 mb-3.5 text-[11px] font-medium tracking-[0.14em] uppercase text-[var(--sec)]/85">
                Navigate
              </h2>
              <ul className="m-0 p-0 list-none space-y-1">
                {navigateLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={`${basePath}${item.href}`}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={navLinkClass}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Group 2: Explore */}
            <nav
              aria-label="Explore"
              data-reveal=""
              data-reveal-dir="right"
              style={{ "--reveal-delay": "90ms" } as React.CSSProperties}
              className="flex flex-col items-start"
            >
              <h2 className="m-0 mb-3.5 text-[11px] font-medium tracking-[0.14em] uppercase text-[var(--sec)]/85">
                Explore
              </h2>
              <ul className="m-0 p-0 list-none space-y-1">
                <li>
                  <Link href="/projects" className={navLinkClass}>
                    Projects
                  </Link>
                </li>
                <li>
                  <Link href="/resume" className={navLinkClass}>
                    Resume
                  </Link>
                </li>
                <li>
                  <Link
                    href={`${basePath}#services`}
                    onClick={(e) => handleNavClick(e, "#services")}
                    className={navLinkClass}
                  >
                    Services
                  </Link>
                </li>
              </ul>

              {/* Utility Action: Back to Top */}
              <div className="mt-4 pt-3 border-t border-[var(--line)]/70 w-full max-w-[140px]">
                <button
                  type="button"
                  onClick={handleReturnToTop}
                  className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--sec)] hover:text-[var(--text)] cursor-pointer transition-colors duration-200 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                >
                  <span>Back to top</span>
                  <ArrowUp
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                    strokeWidth={1.85}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </nav>
          </div>
        </div>

        {/* Bottom Copyright & Availability Strip */}
        <div className="mt-12 pt-6 border-t border-[var(--line)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[13px] text-[var(--sec)]">
          <span>
            &copy; {currentYear} {site.name}. All rights reserved.
          </span>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-[#22c55e] shrink-0"
              />
              <span>Open to work</span>
            </span>
            <span aria-hidden="true" className="hidden sm:inline text-[var(--line-strong)]">
              &middot;
            </span>
            <span>Designed &amp; Developed by {site.name}</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
