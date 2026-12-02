"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { heroShowcaseProjects } from "@/data/projects";
import { TechLogo } from "@/components/ui/TechLogo";
import { ArrowUpRight } from "lucide-react";

export function HeroShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [timerEpoch, setTimerEpoch] = useState(0);
  const [canTilt, setCanTilt] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);
  const total = heroShowcaseProjects.length;
  const activeProject = heroShowcaseProjects[activeIndex];

  // Auto-rotate every 4s (resets whenever user clicks a pill tab)
  useEffect(() => {
    if (total <= 1) return;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4000);

    return () => window.clearInterval(timer);
  }, [total, timerEpoch]);

  // Enable 3D tilt only on fine-pointer desktop devices without reduced-motion
  useEffect(() => {
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncTilt = () => {
      setCanTilt(pointerQuery.matches && !motionQuery.matches);
    };

    syncTilt();
    pointerQuery.addEventListener("change", syncTilt);
    motionQuery.addEventListener("change", syncTilt);
    return () => {
      pointerQuery.removeEventListener("change", syncTilt);
      motionQuery.removeEventListener("change", syncTilt);
    };
  }, []);

  const handleSelectProject = (index: number) => {
    setActiveIndex(index);
    setTimerEpoch((prev) => prev + 1);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xRatio = (e.clientX - rect.left) / rect.width - 0.5;
    const yRatio = (e.clientY - rect.top) / rect.height - 0.5;
    const rotateY = xRatio * 20; // max +/-10deg
    const rotateX = -yRatio * 20; // max +/-10deg
    cardRef.current.style.transform = `perspective(700px) rotateX(${rotateX.toFixed(
      2
    )}deg) rotateY(${rotateY.toFixed(2)}deg)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform =
      "perspective(700px) rotateX(0deg) rotateY(0deg)";
  };

  return (
    <div className="w-full max-w-md mx-auto lg:max-w-none relative pt-6 pb-2">
      {/* Soft Teal / Violet Radial Glow + Faint Grid Backdrop */}
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-[28px] opacity-45 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 35% 35%, rgba(45, 212, 191, 0.16), transparent 55%), radial-gradient(circle at 72% 68%, rgba(124, 108, 240, 0.18), transparent 58%), linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 100% 100%, 28px 28px, 28px 28px",
        }}
      />

      {/* Interactive Tilt Wrapper */}
      <div
        className="relative"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* 3 Floating Chips (hidden on < 480px to prevent overflow) */}
        <div
          aria-hidden="true"
          style={{ animationDelay: "0s" }}
          className="hidden min-[480px]:inline-flex items-center gap-2 absolute -top-4 left-2 sm:left-4 z-20 px-3 py-1.5 rounded-full border border-[var(--line-strong)] bg-[var(--surf)]/90 backdrop-blur-md text-[11px] font-mono text-[var(--text)] shadow-lg hero-chip-bob motion-reduce:animate-none"
        >
          <span className="w-2 h-2 rounded-full bg-[#2dd4bf] animate-pulse motion-reduce:animate-none" />
          <span>Socket.IO live</span>
        </div>

        <div
          aria-hidden="true"
          style={{ animationDelay: "1.3s" }}
          className="hidden min-[480px]:inline-flex items-center gap-1.5 absolute -top-3 right-1 sm:right-2 z-20 px-3 py-1.5 rounded-full border border-[var(--line-strong)] bg-[var(--surf)]/90 backdrop-blur-md text-[11px] font-mono text-[var(--text)] shadow-lg hero-chip-bob motion-reduce:animate-none"
        >
          <span>Razorpay webhook verified</span>
        </div>

        <div
          aria-hidden="true"
          style={{ animationDelay: "2.6s" }}
          className="hidden min-[480px]:inline-flex items-center gap-1.5 absolute bottom-12 -right-1 sm:-right-3 z-20 px-3 py-1.5 rounded-full border border-[var(--line-strong)] bg-[var(--surf)]/90 backdrop-blur-md text-[11px] font-mono text-[var(--text)] shadow-lg hero-chip-bob motion-reduce:animate-none"
        >
          <TechLogo name="PostgreSQL" className="w-3.5 h-3.5 text-[#2dd4bf]" />
          <span>PostgreSQL</span>
        </div>

        {/* Single Glass Showcase Card */}
        <div
          ref={cardRef}
          data-hero-glass-card
          style={{
            transition:
              "transform 220ms cubic-bezier(0.2, 0.8, 0.2, 1), border-color 200ms ease",
          }}
          className="relative z-10 rounded-[22px] bg-[var(--surf)]/85 dark:bg-white/5 backdrop-blur-md border border-[var(--line)] dark:border-white/10 p-6 sm:p-7 shadow-2xl will-change-transform motion-reduce:!transform-none"
        >
          <Link
            key={activeProject.id}
            href={activeProject.href}
            className="block group hero-showcase-enter motion-reduce:animate-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] rounded-lg"
          >
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#2dd4bf]">
                {activeProject.label}
              </span>
              <ArrowUpRight
                className="w-4 h-4 text-[var(--sec)] group-hover:text-[var(--text)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
                aria-hidden="true"
              />
            </div>

            <h3 className="text-2xl sm:text-[28px] font-bold tracking-[-0.02em] text-[var(--text)] m-0">
              {activeProject.name}
            </h3>
            <p className="text-xs sm:text-sm font-mono text-[#7c6cf0] font-medium m-0 mb-3">
              {activeProject.subtitle}
            </p>
            <p className="text-xs sm:text-[14px] text-[var(--sec)] leading-relaxed m-0 mb-5 line-clamp-2">
              {activeProject.description}
            </p>

            <div className="flex flex-wrap gap-2 pt-3.5 border-t border-[var(--line)] dark:border-white/10">
              {activeProject.techs.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[8px] bg-[var(--bg)]/80 border border-[var(--line)] dark:border-white/10 text-xs font-mono text-[var(--text)]"
                >
                  <TechLogo name={tech} className="w-3.5 h-3.5 text-[#2dd4bf]" />
                  <span>{tech}</span>
                </span>
              ))}
            </div>
          </Link>
        </div>
      </div>

      {/* Pill Tabs Below Card */}
      <div
        className="relative z-10 flex flex-wrap items-center gap-2 mt-4"
        role="tablist"
        aria-label="Featured hero projects"
      >
        {heroShowcaseProjects.map((project, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={project.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleSelectProject(idx)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] ${
                isSelected
                  ? "bg-[var(--surf)] text-[var(--text)] border-[var(--line-strong)] font-semibold"
                  : "bg-transparent text-[var(--sec)] border-[var(--line)] hover:text-[var(--text)]"
              }`}
            >
              {project.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
