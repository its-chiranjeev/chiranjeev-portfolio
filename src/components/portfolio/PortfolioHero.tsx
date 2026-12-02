"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import { scrollToTarget } from "@/lib/smoothScroll";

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
      className="pt-[88px] pb-[52px] min-[901px]:pt-[112px] min-[901px]:pb-[70px] border-b border-[var(--line)]"
    >
      <Container size="reference">
        {/* Availability & Location Pill */}
        <span className="inline-flex items-center gap-2 font-mono text-[12px] px-[14px] py-[6px] border border-[var(--line)] rounded-full bg-[var(--surf)] text-[var(--sec)] max-w-full">
          <i
            aria-hidden="true"
            className="w-2 h-2 rounded-full bg-[#22c55e] shrink-0 animate-pulse motion-reduce:animate-none"
          />
          <span className="truncate">Open to work · {location}</span>
        </span>

        {/* Oversized Two-Line Name */}
        <h1 className="text-[clamp(46px,11vw,120px)] font-bold leading-[0.96] tracking-[-0.05em] my-[22px] text-[var(--text)]">
          Chiranjeev
          <br />
          <em className="not-italic text-[var(--acc)]">Rastogi.</em>
        </h1>

        {/* Terminal Role Line with Blinking Caret */}
        <div
          aria-live="off"
          className="font-mono font-medium text-[clamp(16px,2.4vw,22px)] text-[var(--sec)] min-h-[34px] flex items-center gap-2"
        >
          <span aria-hidden="true">&gt;</span>
          <span className="text-[var(--text)]">{typedText}</span>
          <i
            aria-hidden="true"
            className="inline-block w-[9px] h-[1.1em] bg-[var(--acc)] align-[-3px] ref-caret motion-reduce:hidden"
          />
        </div>

        {/* Short Engineering Description */}
        <p className="mt-[18px] mb-0 text-[var(--sec)] max-w-[640px] leading-[1.6]">
          Backend-focused full-stack engineer shipping Node.js, NestJS and
          PostgreSQL systems paired with clean React and Next.js interfaces.
        </p>

        {/* Three Reference Pill CTAs */}
        <div className="flex flex-wrap gap-3 mt-[30px] mb-[48px]">
          <a
            href="#projects"
            onClick={(e) => handleScroll(e, "#projects")}
            className="inline-flex items-center justify-center gap-2 px-[22px] py-[12px] rounded-full font-medium text-[15px] whitespace-nowrap bg-[var(--text)] text-[var(--bg)] border border-[var(--text)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--acc)] max-[520px]:flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
          >
            View Projects
          </a>

          <a
            href="#contact"
            onClick={(e) => handleScroll(e, "#contact")}
            className="inline-flex items-center justify-center gap-2 px-[22px] py-[12px] rounded-full font-medium text-[15px] whitespace-nowrap bg-[var(--surf)] text-[var(--text)] border border-[var(--line)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--acc)] max-[520px]:flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
          >
            Contact Me
          </a>

          <a
            href="/resume/Chiranjeev_Rastogi_Resume.pdf"
            download="Chiranjeev_Rastogi_Resume.pdf"
            className="inline-flex items-center justify-center gap-2 px-[22px] py-[12px] rounded-full font-medium text-[15px] whitespace-nowrap bg-[var(--surf)] text-[var(--text)] border border-[var(--line)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--acc)] max-[520px]:flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
          >
            Resume
          </a>
        </div>
        {children}
      </Container>
    </header>
  );
}
