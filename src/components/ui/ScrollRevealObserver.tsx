"use client";

import { useEffect } from "react";

/**
 * Progressive scroll-reveal observer for `[data-reveal]` elements.
 * Elements stay visible in SSR / reduced-motion / no-JS environments,
 * and elements below the fold animate smoothly upward on first entry.
 */
export function ScrollRevealObserver() {
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );
    if (elements.length === 0) return;

    const revealElement = (el: HTMLElement) => {
      el.setAttribute("data-reveal", "visible");
    };

    const viewportCutoff = window.innerHeight * 0.94;
    const pending: HTMLElement[] = [];

    for (const el of elements) {
      const rect = el.getBoundingClientRect();
      if (rect.top <= viewportCutoff) {
        revealElement(el);
      } else {
        el.setAttribute("data-reveal", "pending");
        pending.push(el);
      }
    }

    document.documentElement.classList.add("reveal-ready");

    if (pending.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            revealElement(entry.target as HTMLElement);
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.06,
        rootMargin: "0px 0px -36px 0px",
      }
    );

    for (const el of pending) {
      observer.observe(el);
    }

    // Ensure elements jumped to via anchor links are revealed immediately
    const handleHashOrScroll = () => {
      const cutoff = window.innerHeight * 0.98;
      for (const el of pending) {
        if (el.getAttribute("data-reveal") === "visible") continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= cutoff) {
          revealElement(el);
          observer.unobserve(el);
        }
      }
    };

    window.addEventListener("hashchange", handleHashOrScroll);
    window.addEventListener("scroll", handleHashOrScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", handleHashOrScroll);
      window.removeEventListener("scroll", handleHashOrScroll);
    };
  }, []);

  return null;
}
