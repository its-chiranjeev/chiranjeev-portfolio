"use client";

import { useEffect } from "react";

/**
 * Lightweight ambient blue cursor-following gradient scoped to /portfolio.
 * Updates CSS custom properties directly via requestAnimationFrame (zero React
 * re-renders), activates only on fine-pointer hover devices, and disables
 * automatically under prefers-reduced-motion.
 */
export function CursorGlow() {
  useEffect(() => {
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const root = document.documentElement;
    let rafId: number | null = null;
    let latestX = 0;
    let latestY = 0;
    let listening = false;

    const flushPosition = () => {
      rafId = null;
      root.style.setProperty("--mx", `${latestX}px`);
      root.style.setProperty("--my", `${latestY}px`);
      root.style.setProperty("--cursor-glow-opacity", "1");
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") {
        return;
      }
      latestX = e.clientX;
      latestY = e.clientY;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(flushPosition);
      }
    };

    const handlePointerLeave = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      root.style.setProperty("--cursor-glow-opacity", "0");
    };

    const attach = () => {
      if (listening) return;
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      document.addEventListener("mouseleave", handlePointerLeave);
      listening = true;
    };

    const detach = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (listening) {
        window.removeEventListener("pointermove", handlePointerMove);
        document.removeEventListener("mouseleave", handlePointerLeave);
        listening = false;
      }
      root.style.setProperty("--cursor-glow-opacity", "0");
    };

    const syncListeners = () => {
      if (pointerQuery.matches && !motionQuery.matches) {
        attach();
      } else {
        detach();
      }
    };

    syncListeners();
    pointerQuery.addEventListener("change", syncListeners);
    motionQuery.addEventListener("change", syncListeners);

    return () => {
      detach();
      pointerQuery.removeEventListener("change", syncListeners);
      motionQuery.removeEventListener("change", syncListeners);
    };
  }, []);

  return (
    <div
      data-cursor-glow
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none transition-opacity duration-300"
      style={{
        opacity: "var(--cursor-glow-opacity, 0)",
        background:
          "radial-gradient(560px circle at var(--mx, 50%) var(--my, 50%), var(--cursor-blue-1), var(--cursor-blue-2) 42%, transparent 72%)",
      }}
    />
  );
}
