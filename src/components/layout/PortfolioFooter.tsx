"use client";

import { Container } from "@/components/ui/Container";
import {
  GithubIcon,
  LinkedinIcon,
  XIcon,
  InstagramIcon,
  LeetCodeIcon,
} from "@/components/ui/icons";
import { CRLogo } from "@/components/brand/CRLogo";
import { ArrowUp, Mail } from "lucide-react";
import { getSiteConfig } from "@/lib/content";
import { scrollToTarget } from "@/lib/smoothScroll";

interface PortfolioFooterProps {
  isPortfolioPage?: boolean;
}

export function PortfolioFooter({
  isPortfolioPage = false,
}: PortfolioFooterProps) {
  const currentYear = new Date().getFullYear();
  const site = getSiteConfig();
  const basePath = isPortfolioPage ? "" : "/portfolio";

  const handleReturnToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToTarget("#hero", {
      offset: 96,
      duration: 0.9,
      ease: "power2.inOut",
      updateHash: true,
    });
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    if (isPortfolioPage) {
      e.preventDefault();
      scrollToTarget(sectionId, {
        offset: 96,
        duration: 0.9,
        ease: "power2.inOut",
        updateHash: true,
      });
    }
  };

  const navItems = [
    { label: "Home", id: "#hero" },
    { label: "About", id: "#about" },
    { label: "Stack", id: "#stack" },
    { label: "Experience", id: "#experience" },
    { label: "Projects", id: "#projects" },
    { label: "What I Build", id: "#what-i-build" },
    { label: "Contact", id: "#contact" },
  ];

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-12 text-xs font-mono text-[var(--text-tertiary)]">
      <Container size="wide">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-[var(--border-subtle)]">
          {/* Left: Identity */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start md:items-center gap-3.5 text-center sm:text-left">
            <CRLogo variant="monogram" size={32} withBadge />
            <div>
              <span className="font-semibold text-sm text-[var(--text-primary)] block">
                Chiranjeev Rastogi
              </span>
              <p className="text-xs text-[var(--text-secondary)]">
                Software Engineer &bull; Ghaziabad, Uttar Pradesh, India
              </p>
            </div>
          </div>

          {/* Center: In-page navigation */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center justify-center gap-5 text-[var(--text-secondary)]"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`${basePath}${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className="hover:text-[var(--acc-text)] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right: Return to top */}
          <div className="flex items-center gap-4">
            <a
              href="#hero"
              onClick={handleReturnToTop}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--acc)]/40 hover:text-[var(--acc-text)] transition-colors cursor-pointer"
              title="Return to top"
              aria-label="Return to top"
            >
              <ArrowUp className="w-4 h-4" />
              <span className="hidden sm:inline">Top</span>
            </a>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="pt-6 flex flex-col gap-3">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <span>
              &copy; {currentYear} Chiranjeev Rastogi. All rights reserved.
            </span>

            <div className="flex flex-wrap items-center justify-center gap-3 text-[var(--text-secondary)]">
              <a
                href={site.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="hover:text-[var(--acc-text)] transition-colors p-1.5"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={site.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="hover:text-[var(--acc-text)] transition-colors p-1.5"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={site.socials.email}
                aria-label="Send Email"
                className="hover:text-[var(--acc-text)] transition-colors p-1.5"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={site.socials.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (formerly Twitter) Profile"
                className="hover:text-[var(--acc-text)] transition-colors p-1.5"
              >
                <XIcon className="w-4 h-4" />
              </a>
              <a
                href={site.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Profile"
                className="hover:text-[var(--acc-text)] transition-colors p-1.5"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={site.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode Profile"
                className="hover:text-[var(--acc-text)] transition-colors p-1.5"
              >
                <LeetCodeIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="text-center sm:text-left text-[11px] text-[var(--text-tertiary)] tracking-tight">
            Designed &amp; Developed by Chiranjeev Rastogi
          </div>
        </div>
      </Container>
    </footer>
  );
}
