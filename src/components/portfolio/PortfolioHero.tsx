"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { scrollToTarget } from "@/lib/smoothScroll";
import { ArrowDown, Download, Mail } from "lucide-react";

interface PortfolioHeroProps {
  name: string;
  title?: string;
  location: string;
}

export function PortfolioHero({
  location = "Ghaziabad, India",
}: PortfolioHeroProps) {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let ctx: { revert: () => void } | null = null;

    const runReveal = async () => {
      try {
        const { default: gsap } = await import("gsap");
        ctx = gsap.context(() => {
          const items = el.querySelectorAll("[data-hero-reveal]");
          if (items.length > 0) {
            gsap.fromTo(
              items,
              { y: 18, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.6,
                stagger: 0.08,
                ease: "power2.out",
                clearProps: "transform,opacity",
              }
            );
          }
        }, el);
      } catch {
        // Content remains visible by default if GSAP fails to load
      }
    };

    runReveal();

    return () => {
      ctx?.revert();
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
    <section
      ref={heroRef}
      id="hero"
      aria-label="Introduction"
      className="relative overflow-hidden border-b border-[var(--line)] pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24"
    >
      {/* Subtle Architectural Grid Background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-30 [background-image:linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] [background-size:80px_80px] [-webkit-mask-image:radial-gradient(ellipse_at_60%_30%,#000_0,transparent_72%)] [mask-image:radial-gradient(ellipse_at_60%_30%,#000_0,transparent_72%)]"
      />

      {/* Restrained Top-Right Cobalt Ambient Wash */}
      <div
        aria-hidden="true"
        className="absolute -top-24 right-[10%] w-[520px] h-[520px] rounded-full pointer-events-none opacity-[0.07]"
        style={{
          background: "radial-gradient(circle, var(--acc) 0%, transparent 68%)",
        }}
      />

      <Container size="wide" className="relative z-10">
        {/* Compact Availability & Location Label */}
        <div
          data-hero-reveal
          className="inline-flex flex-wrap items-center gap-2.5 text-xs sm:text-sm font-mono text-[var(--mute)] border border-[var(--line)] rounded-full px-3.5 py-1.5 mb-8 sm:mb-10 bg-[var(--surf)]/75"
        >
          <span
            className="w-2 h-2 rounded-full bg-[var(--acc)] shrink-0"
            aria-hidden="true"
          />
          <span className="text-[var(--text)] font-medium">
            Software Engineer | Full-Stack Developer
          </span>
          <span className="text-[var(--line-strong)]" aria-hidden="true">
            ·
          </span>
          <span>{location}</span>
        </div>

        {/* Full-Width Oversized Split-Line Editorial Heading */}
        <h1
          data-hero-reveal
          className="text-[clamp(50px,11.8vw,168px)] font-semibold tracking-[-0.05em] leading-[0.88] text-[var(--text)] mb-10 sm:mb-12"
        >
          <span className="block">Chiranjeev</span>
          <span className="block">
            <span
              className="text-transparent"
              style={{ WebkitTextStroke: "1.5px var(--text)" }}
            >
              Rastogi
            </span>
            <span className="text-[var(--acc)]">.</span>
          </span>
        </h1>

        {/* Editorial Headline, Supporting Copy & CTAs */}
        <div
          data-hero-reveal
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 lg:gap-12"
        >
          <div className="space-y-4 max-w-2xl">
            <p className="text-2xl sm:text-3xl lg:text-[36px] leading-[1.14] tracking-[-0.02em] text-[var(--text)] font-normal">
              Building{" "}
              <em className="serif text-[var(--acc-text)] not-italic">
                reliable
              </em>{" "}
              software from interface to infrastructure.
            </p>
            <p className="text-base sm:text-lg text-[var(--sec)] leading-relaxed max-w-[56ch]">
              Backend-focused full-stack engineer shipping{" "}
              <span className="text-[var(--text)] font-medium">
                Node.js, NestJS, and PostgreSQL
              </span>{" "}
              systems paired with clean{" "}
              <span className="text-[var(--text)] font-medium">
                React and Next.js
              </span>{" "}
              interfaces.
            </p>
          </div>

          {/* Primary, Secondary, and Resume CTAs */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Button
              href="#projects"
              onClick={(e) => handleScroll(e, "#projects")}
              variant="primary"
              size="lg"
            >
              <span>View Projects</span>
              <ArrowDown className="w-4 h-4" strokeWidth={1.75} />
            </Button>

            <Button
              href="#contact"
              onClick={(e) => handleScroll(e, "#contact")}
              variant="secondary"
              size="lg"
            >
              <Mail className="w-4 h-4 text-[var(--mute)]" strokeWidth={1.5} />
              <span>Contact Me</span>
            </Button>

            <Button
              href="/resume/Chiranjeev_Rastogi_Resume.pdf"
              download="Chiranjeev_Rastogi_Resume.pdf"
              variant="outline"
              size="lg"
            >
              <Download className="w-4 h-4 text-[var(--mute)]" strokeWidth={1.5} />
              <span>Resume</span>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
