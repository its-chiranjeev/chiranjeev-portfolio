"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import { HeroShowcase } from "@/components/portfolio/HeroShowcase";
import { scrollToTarget } from "@/lib/smoothScroll";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const ROLES = [
  "Full Stack Developer",
  "Software Developer",
  "Backend Developer",
  "API & System Design",
] as const;

interface PortfolioHeroProps {
  name?: string;
  title?: string;
  location: string;
  children?: React.ReactNode;
}

export function PortfolioHero({
  location = "Ghaziabad, India",
  children,
}: PortfolioHeroProps) {
  const [typedText, setTypedText] = useState<string>(ROLES[0]);

  // Reference typewriter loop with blinking caret & reduced-motion fallback
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      return;
    }

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timerId: ReturnType<typeof setTimeout> | null = null;

    const tick = () => {
      const word = ROLES[roleIndex];
      charIndex += deleting ? -1 : 1;
      setTypedText(word.slice(0, charIndex));

      let delay = deleting ? 30 : 70;
      if (!deleting && charIndex === word.length) {
        deleting = true;
        delay = 1500;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % ROLES.length;
        delay = 300;
      }

      timerId = setTimeout(tick, delay);
    };

    timerId = setTimeout(() => {
      setTypedText("");
      timerId = setTimeout(tick, 120);
    }, 500);

    return () => {
      if (timerId !== null) clearTimeout(timerId);
    };
  }, []);

  const handleScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: string
  ) => {
    e.preventDefault();
    scrollToTarget(target, {
      offset: 96,
      duration: 0.8,
      ease: "power2.out",
      updateHash: true,
    });
  };

  return (
    <header
      id="hero"
      aria-label="Introduction"
      className="pt-[88px] pb-[52px] min-[901px]:pt-[112px] min-[901px]:pb-[70px] border-b border-[var(--line)] overflow-x-clip"
    >
      <Container size="reference">
        <div className="grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] gap-10 lg:gap-8 items-center mb-[48px]">
          <div className="min-w-0">
            {/* Availability & Location Pill */}
            <span className="inline-flex items-center gap-2 text-[12px] px-[14px] py-[6px] border border-[var(--line)] rounded-full bg-[var(--surf)] text-[var(--sec)] max-w-full">
              <i
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-[#22c55e] shrink-0 animate-pulse motion-reduce:animate-none"
              />
              <span className="truncate">Open to work · {location}</span>
            </span>

            {/* Oversized Two-Line Name */}
            <h1 className="text-[clamp(44px,10vw,108px)] font-bold leading-[0.96] tracking-[-0.05em] my-[22px] text-[var(--text)]">
              Chiranjeev
              <br />
              <em className="not-italic text-gradient-accent">Rastogi.</em>
            </h1>

            {/* Terminal Role Line with Blinking Caret */}
            <div
              aria-live="off"
              className="font-medium text-[clamp(16px,2.2vw,22px)] text-[var(--sec)] min-h-[34px] flex items-center gap-2"
            >
              <span aria-hidden="true">&gt;</span>
              <span className="text-[var(--text)]">{typedText}</span>
              <i
                aria-hidden="true"
                className="inline-block w-[9px] h-[1.1em] bg-[var(--acc)] align-[-3px] ref-caret motion-reduce:hidden"
              />
            </div>

            {/* Short Engineering Description */}
            <p className="mt-[18px] mb-0 text-[var(--sec)] max-w-[580px] leading-[1.6]">
              Backend-focused full-stack engineer shipping Node.js, NestJS and
              PostgreSQL systems paired with clean React and Next.js interfaces.
            </p>

            {/* Two Reference Pill CTAs */}
            <div className="flex flex-wrap gap-3 mt-[30px]">
              <a
                href="#projects"
                onClick={(e) => handleScroll(e, "#projects")}
                className="inline-flex items-center justify-center gap-2 px-[22px] py-[12px] rounded-full font-semibold text-[15px] whitespace-nowrap bg-[var(--acc2)] text-[#090A0F] [[data-theme=light]_&]:text-white border border-[var(--acc2)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 max-[520px]:flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                <span>Explore Work</span>
                <ArrowDown className="w-4 h-4 shrink-0" strokeWidth={2.2} aria-hidden="true" />
              </a>

              <a
                href="/resume/Chiranjeev_Rastogi_Resume.pdf"
                download="Chiranjeev_Rastogi_Resume.pdf"
                className="glow-border-pill group inline-flex items-center justify-center gap-2 px-[22px] py-[12px] rounded-full font-medium text-[15px] whitespace-nowrap bg-[var(--surf)] text-[var(--text)] border border-[var(--line)] transition-all duration-200 hover:-translate-y-0.5 max-[520px]:flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                <span>Resume</span>
                <ArrowUpRight
                  className="w-4 h-4 shrink-0 text-[var(--acc)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right / Below-CTA Layered Engineering Showcase */}
          <HeroShowcase />
        </div>
        {children}
      </Container>
    </header>
  );
}
