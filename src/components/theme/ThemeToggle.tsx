"use client";

import { useTheme } from "./ThemeProvider";
import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

function useMounted(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

/**
 * Half-filled circular contrast icon for light/dark theme switching.
 */
export function HalfCircleThemeIcon({ isDark }: { isDark: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isDark ? "rotate-0" : "rotate-180"
      }`}
    >
      <circle
        cx="8"
        cy="8"
        r="6.25"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M8 1.75A6.25 6.25 0 0 1 8 14.25V1.75Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();

  if (!mounted) {
    return (
      <button
        type="button"
        aria-label="Toggle theme"
        className={`w-9 h-9 rounded-full border border-[var(--line)] bg-[var(--surf)] text-[var(--text)] flex items-center justify-center transition-colors ${className}`}
      >
        <span className="w-4 h-4 block" />
      </button>
    );
  }

  const isDark = resolvedTheme === "dark";

  const toggleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const hasPointerOrigin = e.clientX !== 0 || e.clientY !== 0;
    const x = hasPointerOrigin ? e.clientX : rect.left + rect.width / 2;
    const y = hasPointerOrigin ? e.clientY : rect.top + rect.height / 2;
    setTheme(isDark ? "light" : "dark", { x, y });
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
      className={`w-9 h-9 rounded-full border border-[var(--line)] bg-[var(--surf)] text-[var(--text)] hover:border-[var(--acc)] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] shrink-0 ${className}`}
    >
      <HalfCircleThemeIcon isDark={isDark} />
    </button>
  );
}
