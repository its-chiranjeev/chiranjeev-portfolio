"use client";

import { useEffect, useRef } from "react";

interface GlowSpec {
  speed: number;
  className: string;
}

const GLOW_LAYERS: GlowSpec[] = [
  { speed: 0.18, className: "fx-glow fx-glow--1" },
  { speed: 0.35, className: "fx-glow fx-glow--2" },
  { speed: 0.12, className: "fx-glow fx-glow--3" },
  { speed: 0.28, className: "fx-glow fx-glow--4" },
];

/**
 * Full-viewport parallax ambient background inspired by the reference `#fx` system:
 * top conic spotlight beam, seamless-looping 64px architectural grid, 4 multi-speed
 * parallax glow layers, framing vertical rails, pointer spotlight, and film grain.
 */
export function ScrollableBackground() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    const glows = Array.from(root.querySelectorAll<HTMLElement>("[data-fx-glow]"));
    const grid = root.querySelector<HTMLElement>("[data-fx-grid]");
    const beam = root.querySelector<HTMLElement>("[data-fx-beam]");
    const spot = root.querySelector<HTMLElement>("[data-fx-spot]");

    let ticking = false;

    const updateScroll = () => {
      ticking = false;
      const y = window.scrollY;

      for (const g of glows) {
        const speed = Number(g.dataset.fxSpeed || "0");
        g.style.transform = `translate3d(0, ${(-y * speed).toFixed(1)}px, 0)`;
      }

      if (grid) {
        const offset = -((y * 0.12) % 64);
        grid.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      }

      if (beam) {
        beam.style.opacity = String(Math.max(0, 1 - y / 700));
        beam.style.transform = `translate3d(0, ${(-y * 0.2).toFixed(1)}px, 0)`;
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScroll);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!spot) return;
      spot.style.setProperty("--fx-x", `${e.clientX}px`);
      spot.style.setProperty("--fx-y", `${e.clientY}px`);
    };

    if (!reducedMotion) {
      updateScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      if (finePointer) {
        window.addEventListener("pointermove", onPointerMove, { passive: true });
      }
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fx-root fixed inset-0 z-0 overflow-hidden pointer-events-none select-none"
    >
      <div data-fx-beam="" className="fx-beam" />
      <div data-fx-grid="" className="fx-grid" />

      {GLOW_LAYERS.map((layer, index) => (
        <div
          key={index}
          data-fx-glow=""
          data-fx-speed={layer.speed}
          className={layer.className}
        />
      ))}

      <div className="fx-rail fx-rail--left" />
      <div className="fx-rail fx-rail--right" />
      <div data-fx-spot="" className="fx-spot" />
      <div className="fx-grain" />
    </div>
  );
}
