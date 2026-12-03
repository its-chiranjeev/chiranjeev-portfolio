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
  const [indexTracker, setIndexTracker] = useState({
    curr: activeIndex,
    prev: activeIndex,
  });
  if (indexTracker.curr !== activeIndex) {
    setIndexTracker({ curr: activeIndex, prev: indexTracker.curr });
  }
  const [stageWidth, setStageWidth] = useState(960);
  const [isCardHovered, setIsCardHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [canAutoplay, setCanAutoplay] = useState(false);
  const [isDark, setIsDark] = useState(true);

  const dragStartX = useRef<number | null>(null);
  const isDragging = useRef(false);
  const total = items.length;

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateWidth = () => {
      setStageWidth(el.clientWidth || 960);
    };

    updateWidth();

    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver((entries) => {
        for (const entry of entries) {
          setStageWidth(entry.contentRect.width || 960);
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

  const goNext = useCallback(() => {
    onChangeIndex((activeIndex + 1) % total);
  }, [activeIndex, onChangeIndex, total]);

  const goPrev = useCallback(() => {
    onChangeIndex((activeIndex - 1 + total) % total);
  }, [activeIndex, onChangeIndex, total]);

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

  const isMobile = stageWidth < 560;
  const cardWidth = isMobile
    ? Math.round(stageWidth * 0.7)
    : Math.max(275, Math.min(310, Math.round(stageWidth * 0.28)));
  const spacingFactor = isMobile ? 0.34 : 0.19;
  const stageHeight = isMobile ? 380 : 375;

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
      {/* Overflow-hidden Stage */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        style={{ height: `${stageHeight}px` }}
        className="relative w-full overflow-hidden select-none touch-pan-y"
      >
        {items.map((item, index) => {
          const key = getKey(item, index);

          // Circular shortest-path offset so 5 -> 1 -> 2 -> 3 -> 4 -> 5 loops seamlessly
          let d = index - activeIndex;
          if (d > total / 2) d -= total;
          if (d < -total / 2) d += total;

          let prevD = index - indexTracker.prev;
          if (prevD > total / 2) prevD -= total;
          if (prevD < -total / 2) prevD += total;

          const didWrap = Math.abs(d - prevD) > 2;

          const ad = Math.abs(d);
          const isHidden = ad > 2;
          const isActive = d === 0;
          const translateX = d * stageWidth * spacingFactor;
          const translateY = ad * ad * 14;
          const rotateDeg = d * 7;
          const scale = 1 - ad * 0.09;
          const opacity = isHidden
            ? 0
            : isDark
            ? Math.max(0, 1 - ad * 0.18)
            : isActive
            ? 1
            : ad === 1
            ? 0.92
            : 0.78;

          return (
            <div
              key={key}
              aria-hidden={!isActive}
              onMouseEnter={() => {
                if (!isHidden) setIsCardHovered(true);
              }}
              onMouseLeave={() => setIsCardHovered(false)}
              onClick={() => {
                if (!isActive && !isHidden) {
                  onChangeIndex(index);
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
                    ? isDark
                      ? "blur(1.5px) brightness(0.84)"
                      : "blur(1.5px)"
                    : isDark
                    ? "blur(3.5px) brightness(0.72)"
                    : "blur(3.5px)",
                zIndex: 10 - ad,
                pointerEvents: isHidden ? "none" : "auto",
                transition: didWrap
                  ? "none"
                  : "transform 500ms cubic-bezier(.2,.8,.2,1), opacity 500ms cubic-bezier(.2,.8,.2,1), filter 500ms cubic-bezier(.2,.8,.2,1)",
              }}
              className={`absolute left-1/2 top-3 motion-reduce:!transition-none ${
                isActive ? "cursor-default" : "cursor-pointer"
              }`}
            >
              {renderItem(item, index, isActive)}
            </div>
          );
        })}
      </div>
    </div>
  );
}
