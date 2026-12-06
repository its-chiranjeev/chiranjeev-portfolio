"use client";

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

export interface FanCarouselProps<T> {
  items: T[];
  renderItem: (item: T, index: number, isActive: boolean) => React.ReactNode;
  getKey: (item: T, index: number) => string;
  activeIndex: number;
  onChangeIndex: (index: number) => void;
  autoplayMs?: number;
  ariaLabel?: string;
}

const SLOTS = [-4, -3, -2, -1, 0, 1, 2, 3, 4] as const;

export function FanCarousel<T>({
  items,
  renderItem,
  getKey,
  activeIndex,
  onChangeIndex,
  autoplayMs = 3500,
  ariaLabel = "Carousel",
}: FanCarouselProps<T>) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [virtualIndex, setVirtualIndex] = useState<number>(activeIndex);
  const [stageWidth, setStageWidth] = useState(1280);
  const [isCardHovered, setIsCardHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [canAutoplay, setCanAutoplay] = useState(false);
  const [isDark, setIsDark] = useState(true);

  const dragStartX = useRef<number | null>(null);
  const isDragging = useRef(false);
  const total = items.length;

  // Keep virtualIndex synced if parent changes activeIndex externally
  const normalizedVirtual = ((virtualIndex % total) + total) % total;
  if (total > 0 && normalizedVirtual !== activeIndex) {
    const rawDiff = activeIndex - normalizedVirtual;
    const half = Math.floor(total / 2);
    const shortestDiff = ((rawDiff + total + half) % total) - half;
    setVirtualIndex(virtualIndex + shortestDiff);
  }

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateWidth = () => {
      setStageWidth(el.clientWidth || 1280);
    };

    updateWidth();

    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver((entries) => {
        for (const entry of entries) {
          setStageWidth(entry.contentRect.width || 1280);
        }
      });
      observer.observe(el);
      return () => observer.disconnect();
    }

    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");

    const syncAutoplay = () => {
      setCanAutoplay(!motionQuery.matches && pointerQuery.matches);
    };
    const handleVisibility = () => {
      setIsTabHidden(document.visibilityState !== "visible");
    };
    const syncTheme = () => {
      const theme = document.documentElement.getAttribute("data-theme");
      setIsDark(theme !== "light");
    };

    syncAutoplay();
    handleVisibility();
    syncTheme();

    motionQuery.addEventListener("change", syncAutoplay);
    pointerQuery.addEventListener("change", syncAutoplay);
    document.addEventListener("visibilitychange", handleVisibility);

    const themeObserver = new MutationObserver(syncTheme);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "class"],
    });

    return () => {
      motionQuery.removeEventListener("change", syncAutoplay);
      pointerQuery.removeEventListener("change", syncAutoplay);
      document.removeEventListener("visibilitychange", handleVisibility);
      themeObserver.disconnect();
    };
  }, []);

  const isPaused = !canAutoplay || isCardHovered || isFocused || isTabHidden;

  const stepBy = useCallback(
    (delta: number) => {
      if (total <= 0) return;
      const nextVirtual = virtualIndex + delta;
      setVirtualIndex(nextVirtual);
      onChangeIndex(((nextVirtual % total) + total) % total);
    },
    [virtualIndex, onChangeIndex, total]
  );

  const goNext = useCallback(() => stepBy(1), [stepBy]);
  const goPrev = useCallback(() => stepBy(-1), [stepBy]);

  useEffect(() => {
    if (isPaused || total <= 1) return;
    const timer = window.setInterval(goNext, autoplayMs);
    return () => window.clearInterval(timer);
  }, [isPaused, goNext, autoplayMs, total]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
    isDragging.current = true;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current || dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    if (Math.abs(delta) >= 40) {
      isDragging.current = false;
      dragStartX.current = null;
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  const handlePointerEnd = () => {
    isDragging.current = false;
    dragStartX.current = null;
  };

  const handleBlurCapture = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setIsFocused(false);
    }
  };

  const isMobile = stageWidth < 640;
  const isTablet = stageWidth >= 640 && stageWidth < 1024;
  const cardWidth = isMobile
    ? Math.max(264, Math.min(320, stageWidth - 48))
    : isTablet
      ? Math.max(290, Math.min(335, Math.round(stageWidth * 0.42)))
      : Math.max(305, Math.min(355, Math.round(stageWidth * 0.235)));

  // Overlapping hand-of-cards fan spacing (zero gaps between adjacent cards, matching reference)
  const stepX = isMobile
    ? Math.round(cardWidth * 0.56)
    : isTablet
      ? Math.round(cardWidth * 0.68)
      : Math.round(cardWidth * 0.72);

  const stageHeight = isMobile ? 430 : 475;

  return (
    <div
      data-what-i-build-showcase
      data-paused={String(isPaused)}
      data-active-index={activeIndex}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={handleBlurCapture}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          goNext();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          goPrev();
        }
      }}
    >
      {/* Full-bleed stage for continuous conveyor-fan entry/exit */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        style={{ height: `${stageHeight}px` }}
        className="relative w-full overflow-x-clip overflow-y-visible select-none touch-pan-y"
      >
        {SLOTS.map((slot) => {
          const virtualPos = virtualIndex + slot;
          const itemIndex = ((virtualPos % total) + total) % total;
          const item = items[itemIndex];
          const ad = Math.abs(slot);
          const isActive = slot === 0;
          const isOffscreen = isMobile || isTablet ? ad > 1 : ad > 2;

          const translateX = slot * stepX;
          const translateY = ad * ad * (isMobile ? 10 : 14);
          const rotateDeg = slot * (isMobile ? 4 : 5.5);
          const scale =
            ad === 0 ? 1 : ad === 1 ? 0.94 : ad === 2 ? 0.88 : 0.82;
          const opacity = isOffscreen
            ? 0
            : isActive
              ? 1
              : isMobile
                ? 0.45
                : ad === 1
                  ? isDark
                    ? 0.96
                    : 0.98
                  : isDark
                    ? 0.9
                    : 0.94;

          return (
            <div
              key={`${virtualPos}-${getKey(item, itemIndex)}`}
              aria-hidden={!isActive}
              inert={!isActive}
              onMouseEnter={() => {
                if (!isOffscreen) setIsCardHovered(true);
              }}
              onMouseLeave={() => setIsCardHovered(false)}
              onClick={() => {
                if (!isActive && !isOffscreen) {
                  stepBy(slot);
                }
              }}
              style={{
                width: `${cardWidth}px`,
                transform: `translateX(calc(-50% + ${translateX}px)) translateY(${translateY}px) rotate(${rotateDeg}deg) scale(${scale})`,
                opacity,
                filter:
                  ad === 0
                    ? "none"
                    : ad === 1
                      ? "none"
                      : "blur(0.5px)",
                zIndex: 10 - ad,
                pointerEvents: isOffscreen ? "none" : "auto",
                transition:
                  "transform 700ms cubic-bezier(0.22, 1, 0.36, 1), opacity 700ms cubic-bezier(0.22, 1, 0.36, 1), filter 700ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className={`absolute left-1/2 top-6 motion-reduce:!transition-none ${
                isActive ? "cursor-default" : "cursor-pointer"
              }`}
            >
              {renderItem(item, itemIndex, isActive)}
            </div>
          );
        })}
      </div>

      {/* Subtle Minimal Pagination Dots */}
      {total > 1 && (
        <div
          className="flex items-center justify-center gap-1.5 mt-1"
          role="tablist"
          aria-label="Select capability card"
        >
          {items.map((item, idx) => {
            const selected = idx === activeIndex;
            const rawDiff = idx - activeIndex;
            const half = Math.floor(total / 2);
            const shortest = ((rawDiff + total + half) % total) - half;
            return (
              <button
                key={getKey(item, idx)}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-label={`Show card ${idx + 1}`}
                onClick={() => stepBy(shortest)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] ${
                  selected
                    ? "w-6 bg-[var(--acc)]"
                    : "w-1.5 bg-[var(--line-strong)] hover:bg-[var(--sec)]"
                }`}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
