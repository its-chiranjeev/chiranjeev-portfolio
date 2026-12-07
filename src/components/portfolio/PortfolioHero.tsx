"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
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
  const headerRef = useRef<HTMLElement>(null);
  const firstNameRef = useRef<HTMLSpanElement>(null);
  const lastNameRef = useRef<HTMLSpanElement>(null);

  // Bidirectional scroll-linked split: Chiranjeev -> right, Rastogi. -> left on scroll down,
  // returning smoothly back into alignment on scroll up.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    let current = 0;
    let target = 0;
    let rafId: number | null = null;

    const getTargetProgress = () => {
      const span = Math.max(
        380,
        (headerRef.current?.offsetHeight ?? 560) * 0.92
      );
      return Math.min(1, Math.max(0, window.scrollY / span));
    };

    const applySplit = (progress: number) => {
      const maxShift = Math.min(280, window.innerWidth * 0.24);
      const shift = progress * maxShift;
      const opacity = 1 - progress * 0.6;

      if (firstNameRef.current) {
        firstNameRef.current.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0)`;
        firstNameRef.current.style.opacity = opacity.toFixed(3);
      }
      if (lastNameRef.current) {
        lastNameRef.current.style.transform = `translate3d(${(-shift).toFixed(1)}px, 0, 0)`;
        lastNameRef.current.style.opacity = opacity.toFixed(3);
      }
    };

    const tick = () => {
      current += (target - current) * 0.14;
      applySplit(current);

      if (Math.abs(target - current) > 0.001) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        current = target;
        applySplit(current);
        rafId = null;
      }
    };

    const handleScrollOrResize = () => {
      target = getTargetProgress();
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    target = getTargetProgress();
    current = target;
    applySplit(current);

    window.addEventListener("scroll", handleScrollOrResize, { passive: true });
    window.addEventListener("resize", handleScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScrollOrResize);
      window.removeEventListener("resize", handleScrollOrResize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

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
      ref={headerRef}
      id="hero"
      aria-label="Introduction"
      className="pt-[88px] pb-[52px] min-[901px]:pt-[112px] min-[901px]:pb-[70px] border-b border-[var(--line)] overflow-x-clip"
    >
      <Container size="reference">
        <div className="max-w-[1040px] mb-[48px]">
          <div className="min-w-0">
            {/* Availability & Location Pill */}
            <span className="inline-flex items-center gap-2 text-[12px] px-[14px] py-[6px] border border-[var(--line)] rounded-full bg-[var(--surf)] text-[var(--sec)] max-w-full">
              <i
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-[#22c55e] shrink-0 animate-pulse motion-reduce:animate-none"
              />
              <span className="truncate">Open to work · {location}</span>
            </span>

            {/* Oversized Two-Line Name with Bidirectional Scroll Split */}
            <h1 className="text-[clamp(52px,11.5vw,148px)] font-bold leading-[0.92] tracking-[-0.055em] my-[24px] text-[var(--text)]">
              <span ref={firstNameRef} className="block will-change-transform">
                Chiranjeev
              </span>
              <span ref={lastNameRef} className="block will-change-transform">
                <em className="not-italic text-gradient-accent">Rastogi.</em>
              </span>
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
        </div>
        {children}
      </Container>
    </header>
  );
}
