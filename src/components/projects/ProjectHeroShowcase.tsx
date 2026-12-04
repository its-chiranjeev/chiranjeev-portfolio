"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { ModernCloseIcon } from "@/components/ui/icons";
import { HeroShowcaseSlide } from "@/types/project";

interface ProjectHeroShowcaseProps {
  projectTitle: string;
  slides: HeroShowcaseSlide[];
}

export function ProjectHeroShowcase({
  projectTitle,
  slides,
}: ProjectHeroShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const safeIndex = Math.min(activeIndex, Math.max(0, slides.length - 1));
  const activeSlide = slides[safeIndex];
  const hasMultiple = slides.length > 1;

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }, [slides.length]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, [slides.length]);

  // Smooth auto-advance when multiple slides exist (pauses on hover/focus/lightbox and respects reduced motion)
  useEffect(() => {
    if (!hasMultiple || isPaused || lightboxOpen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(goNext, 4200);
    return () => window.clearInterval(timer);
  }, [hasMultiple, isPaused, lightboxOpen, goNext]);

  useEffect(() => {
    if (!lightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxOpen(false);
      } else if (hasMultiple && e.key === "ArrowLeft") {
        goPrev();
      } else if (hasMultiple && e.key === "ArrowRight") {
        goNext();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxOpen, hasMultiple, goPrev, goNext]);

  if (!activeSlide) return null;

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!hasMultiple || touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 40) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  return (
    <div className="mt-8 pt-6 border-t border-[var(--line)]">
      {/* Section Header */}
      <div className="flex items-center justify-between gap-3 mb-4">
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--acc)]">
          Visual Overview
        </span>
      </div>

      {/* Shadowistic Slide Deck Stage (Compact max-w-3xl, auto-sliding, swipeable, depth shadow) */}
      <div
        className="relative max-w-3xl mx-auto"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Subtle stacked shadow layer behind active slide when multiple views exist */}
        {hasMultiple && (
          <div
            aria-hidden="true"
            className="hidden sm:block absolute -inset-x-3 top-3 bottom-3 rounded-[22px] bg-[var(--surf)]/50 border border-[var(--line)]/70 shadow-[0_24px_60px_rgba(0,0,0,0.28)] pointer-events-none"
          />
        )}

        <div className="relative rounded-[20px] border border-[var(--line)] bg-[var(--surf)] overflow-hidden shadow-[0_20px_54px_rgba(17,19,24,0.12)] dark:shadow-[0_24px_64px_rgba(0,0,0,0.45)]">
          {/* Sliding Track */}
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            style={{ transform: `translate3d(-${safeIndex * 100}%, 0, 0)` }}
          >
            {slides.map((slide, idx) => (
              <div
                key={slide.src}
                className="relative w-full shrink-0 aspect-video bg-[var(--surf)]"
              >
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={`Inspect ${slide.label} fullscreen`}
                  className="relative block w-full h-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--focus-ring)]"
                >
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 768px"
                    className="object-contain object-center"
                    priority={idx === 0}
                  />
                </button>
              </div>
            ))}
          </div>

          {/* Bottom Theme-Aware Vignette + Frosted Caption Bar */}
          <div className="relative z-10 -mt-8 px-4 sm:px-5 pb-3.5 sm:pb-4 pt-6 bg-gradient-to-b from-transparent via-[var(--surf)]/90 to-[var(--surf)] backdrop-blur-md shadow-[0_-18px_34px_rgba(255,255,255,0.65)] dark:shadow-[0_-18px_36px_rgba(9,10,15,0.85)] flex items-center justify-between gap-3">
            <div className="min-w-0">
              <span className="block text-xs sm:text-sm font-semibold text-[var(--text)] truncate">
                {activeSlide.label}
              </span>
              <p className="text-[11.5px] sm:text-xs text-[var(--sec)] truncate mt-0.5">
                {activeSlide.caption}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {hasMultiple && (
                <div className="flex items-center gap-1.5 mr-1" role="tablist" aria-label="Slide selector">
                  {slides.map((slide, idx) => {
                    const isSelected = idx === safeIndex;
                    return (
                      <button
                        key={slide.src}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        aria-label={`Show ${slide.label}`}
                        onClick={() => setActiveIndex(idx)}
                        className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] ${
                          isSelected
                            ? "w-6 bg-[var(--text)]"
                            : "w-2 bg-[var(--text)]/25 hover:bg-[var(--text)]/50"
                        }`}
                      />
                    );
                  })}
                </div>
              )}

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Expand ${activeSlide.label} fullscreen`}
                className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[var(--line)] bg-[var(--surf-2)] text-[var(--sec)] hover:text-[var(--text)] hover:border-[var(--line-strong)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${projectTitle} — ${activeSlide.label}`}
          className="fixed inset-0 z-[70] bg-black/88 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="w-full max-w-6xl flex items-center justify-between gap-4 mb-3 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#8B7CFF]">
                {activeSlide.label}
              </p>
              <p className="text-sm text-white/80 truncate">
                {activeSlide.caption}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close fullscreen preview"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ModernCloseIcon className="w-4 h-4" />
            </button>
          </div>

          <div
            className="relative w-full max-w-6xl aspect-video rounded-2xl overflow-hidden border border-white/15 bg-[#090A0F] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={activeSlide.src}
              alt={activeSlide.alt}
              fill
              sizes="100vw"
              className="object-contain"
            />

            {hasMultiple && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous showcase image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/65 border border-white/15 text-white hover:bg-black/85 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next showcase image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/65 border border-white/15 text-white hover:bg-black/85 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
