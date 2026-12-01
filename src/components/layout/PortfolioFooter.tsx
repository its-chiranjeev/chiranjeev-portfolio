"use client";

import { Container } from "@/components/ui/Container";
import { GithubIcon, LinkedinIcon, XIcon } from "@/components/ui/icons";
import { CRMonogramSvg } from "@/components/brand/CRLogo";
import { Mail } from "lucide-react";
import { getSiteConfig } from "@/lib/content";
import { scrollToTarget } from "@/lib/smoothScroll";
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

  const handleReturnToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isPortfolioPage) {
      e.preventDefault();
      scrollToTarget("#hero", {
        offset: 96,
        duration: 0.9,
        ease: "power2.inOut",
        updateHash: true,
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
        duration: 0.9,
        ease: "power2.inOut",
        updateHash: true,
      });
    }
  };

  return (
    <footer className="border-t border-[var(--line)] bg-[var(--surf)] pt-12 pb-[34px]">
      <Container size="reference">
        {/* Reference 3-Column .ft Grid */}
        <div className="grid grid-cols-1 min-[901px]:grid-cols-[1.4fr_1fr_1fr] gap-[30px]">
          {/* Column 1: CR Identity & Verified Socials (GitHub, LinkedIn, X, Email — no Instagram/Facebook) */}
          <div>
            <div className="flex items-center gap-3 font-bold text-[18px] text-[var(--text)]">
              <span className="w-[42px] h-[42px] rounded-[12px] bg-[var(--bg)] border border-[var(--line)] grid place-items-center shrink-0">
                <CRMonogramSvg size={24} />
              </span>
              <span>Chiranjeev Rastogi</span>
            </div>
            <p className="text-[var(--sec)] text-[14px] mt-3.5 mb-[18px]">
              Software Engineer &middot; Ghaziabad, Uttar Pradesh, India
            </p>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={site.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="w-10 h-10 rounded-full border border-[var(--line)] bg-[var(--bg)] text-[var(--text)] hover:border-[var(--acc)] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                <GithubIcon className="w-[18px] h-[18px]" />
              </a>
              <a
                href={site.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className="w-10 h-10 rounded-full border border-[var(--line)] bg-[var(--bg)] text-[var(--text)] hover:border-[var(--acc)] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                <LinkedinIcon className="w-[18px] h-[18px]" />
              </a>
              <a
                href={site.socials.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                title="X"
                className="w-10 h-10 rounded-full border border-[var(--line)] bg-[var(--bg)] text-[var(--text)] hover:border-[var(--acc)] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                <XIcon className="w-[18px] h-[18px]" />
              </a>
              <a
                href={site.socials.email}
                aria-label="Email"
                title="Email"
                className="w-10 h-10 rounded-full border border-[var(--line)] bg-[var(--bg)] text-[var(--text)] hover:border-[var(--acc)] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                <Mail className="w-[18px] h-[18px]" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigate */}
          <div>
            <h6 className="m-0 mb-3 font-mono font-medium text-[12px] tracking-[0.12em] uppercase text-[var(--sec)]">
              Navigate
            </h6>
            <Link
              href={`${basePath}#hero`}
              onClick={(e) => handleNavClick(e, "#hero")}
              className="block text-[var(--sec)] hover:text-[var(--text)] py-[3px] text-[15px] transition-colors"
            >
              Home
            </Link>
            <Link
              href={`${basePath}#about`}
              onClick={(e) => handleNavClick(e, "#about")}
              className="block text-[var(--sec)] hover:text-[var(--text)] py-[3px] text-[15px] transition-colors"
            >
              About
            </Link>
            <Link
              href={`${basePath}#stack`}
              onClick={(e) => handleNavClick(e, "#stack")}
              className="block text-[var(--sec)] hover:text-[var(--text)] py-[3px] text-[15px] transition-colors"
            >
              Stack
            </Link>
            <Link
              href={`${basePath}#experience`}
              onClick={(e) => handleNavClick(e, "#experience")}
              className="block text-[var(--sec)] hover:text-[var(--text)] py-[3px] text-[15px] transition-colors"
            >
              Experience
            </Link>
          </div>

          {/* Column 3: More */}
          <div>
            <h6 className="m-0 mb-3 font-mono font-medium text-[12px] tracking-[0.12em] uppercase text-[var(--sec)]">
              More
            </h6>
            <Link
              href={`${basePath}#projects`}
              onClick={(e) => handleNavClick(e, "#projects")}
              className="block text-[var(--sec)] hover:text-[var(--text)] py-[3px] text-[15px] transition-colors"
            >
              Projects
            </Link>
            <Link
              href={`${basePath}#what-i-build`}
              onClick={(e) => handleNavClick(e, "#what-i-build")}
              className="block text-[var(--sec)] hover:text-[var(--text)] py-[3px] text-[15px] transition-colors"
            >
              What I Build
            </Link>
            <Link
              href={`${basePath}#contact`}
              onClick={(e) => handleNavClick(e, "#contact")}
              className="block text-[var(--sec)] hover:text-[var(--text)] py-[3px] text-[15px] transition-colors"
            >
              Contact
            </Link>
            <Link
              href={`${basePath}#hero`}
              onClick={handleReturnToTop}
              className="block text-[var(--sec)] hover:text-[var(--text)] py-[3px] text-[15px] transition-colors"
            >
              Back to top &uarr;
            </Link>
          </div>
        </div>

        {/* Bottom Copyright Strip (.fb) */}
        <div className="flex flex-wrap justify-between gap-2.5 mt-[34px] pt-5 border-t border-[var(--line)] text-[var(--sec)] text-[14px]">
          <span>&copy; {currentYear} Chiranjeev Rastogi. All rights reserved.</span>
          <span>Designed &amp; Developed by Chiranjeev Rastogi</span>
        </div>
      </Container>
    </footer>
  );
}
