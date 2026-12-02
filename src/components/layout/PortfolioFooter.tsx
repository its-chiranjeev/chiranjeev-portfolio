"use client";

import { Container } from "@/components/ui/Container";
import { CRMonogramSvg } from "@/components/brand/CRLogo";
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
        {/* Reference 3-Column .ft Grid on desktop, centered + side-by-side nav on mobile/tablet */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr_1fr] gap-8 lg:gap-[30px] text-center lg:text-left">
          {/* Column 1: CR Identity & Verified Socials */}
          <div className="flex flex-col items-center lg:items-start">
            <div className="flex items-center justify-center lg:justify-start gap-3 font-bold text-[18px] text-[var(--text)]">
              <span className="w-[42px] h-[42px] rounded-[12px] bg-[var(--bg)] border border-[var(--line)] grid place-items-center shrink-0">
                <CRMonogramSvg size={24} />
              </span>
              <span>Chiranjeev Rastogi</span>
            </div>
            <p className="text-[var(--sec)] text-[14px] mt-3.5 mb-[18px]">
              Software Engineer &middot; Ghaziabad, Uttar Pradesh, India
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-[10px]">
              {[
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
                    site.socials.instagram ||
                    "https://www.instagram.com/its.chiranjeev/",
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
                    site.socials.leetcode ||
                    "https://leetcode.com/u/its_chiranjeev11/",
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
              ].map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  aria-label={item.name}
                  title={item.name}
                  className="w-10 h-10 rounded-full border border-[var(--line)] bg-[var(--surf)] text-[var(--text)] hover:-translate-y-0.5 hover:border-[var(--acc)] inline-flex items-center justify-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                >
                  <svg
                    className="w-[18px] h-[18px] fill-none stroke-current stroke-[2]"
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

          {/* Navigation Groups: Side-by-Side 2 Columns centered as a block, left-aligned vertically on Mobile/Tablet */}
          <div className="grid grid-cols-2 gap-8 sm:gap-10 w-fit mx-auto text-left lg:contents">
            {/* Column 2: Navigate */}
            <div>
              <h6 className="m-0 mb-3 font-mono font-medium text-[12px] tracking-[0.12em] uppercase text-[var(--sec)]">
                Navigate
              </h6>
              <Link
                href={`${basePath}#hero`}
                onClick={(e) => handleNavClick(e, "#hero")}
                className="block text-[var(--sec)] hover:text-[var(--text)] py-1 text-[15px] transition-colors"
              >
                Home
              </Link>
              <Link
                href={`${basePath}#about`}
                onClick={(e) => handleNavClick(e, "#about")}
                className="block text-[var(--sec)] hover:text-[var(--text)] py-1 text-[15px] transition-colors"
              >
                About
              </Link>
              <Link
                href={`${basePath}#stack`}
                onClick={(e) => handleNavClick(e, "#stack")}
                className="block text-[var(--sec)] hover:text-[var(--text)] py-1 text-[15px] transition-colors"
              >
                Stack
              </Link>
              <Link
                href={`${basePath}#experience`}
                onClick={(e) => handleNavClick(e, "#experience")}
                className="block text-[var(--sec)] hover:text-[var(--text)] py-1 text-[15px] transition-colors"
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
                className="block text-[var(--sec)] hover:text-[var(--text)] py-1 text-[15px] transition-colors"
              >
                Projects
              </Link>
              <Link
                href={`${basePath}#what-i-build`}
                onClick={(e) => handleNavClick(e, "#what-i-build")}
                className="block text-[var(--sec)] hover:text-[var(--text)] py-1 text-[15px] transition-colors"
              >
                What I Build
              </Link>
              <Link
                href={`${basePath}#contact`}
                onClick={(e) => handleNavClick(e, "#contact")}
                className="block text-[var(--sec)] hover:text-[var(--text)] py-1 text-[15px] transition-colors"
              >
                Contact
              </Link>
              <Link
                href={`${basePath}#hero`}
                onClick={handleReturnToTop}
                className="block text-[var(--sec)] hover:text-[var(--text)] py-1 text-[15px] transition-colors"
              >
                Back to top &uarr;
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip (.fb) */}
        <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-between text-center gap-2 mt-[34px] pt-5 border-t border-[var(--line)] text-[var(--sec)] text-[14px]">
          <span>&copy; {currentYear} Chiranjeev Rastogi. All rights reserved.</span>
          <span>Designed &amp; Developed by Chiranjeev Rastogi</span>
        </div>
      </Container>
    </footer>
  );
}
