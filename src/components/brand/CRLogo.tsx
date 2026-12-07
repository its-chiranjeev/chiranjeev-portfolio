import React, { useId } from "react";
import Link from "next/link";

export interface CRLogoProps {
  /**
   * Logo variant:
   * - "monogram": Standalone CR emblem (with or without badge)
   * - "wordmark": Monogram icon paired with full name and descriptor
   * - "navbar": Specifically tailored for navbar header with hover effects
   * - "loader": Prominent animated version for bootloader screen
   * - "favicon": 1:1 square icon variant
   */
  variant?: "monogram" | "wordmark" | "navbar" | "loader" | "favicon" | "full";
  /** Width and height of the monogram icon (e.g. 24, 28, 32, 48, 64) */
  size?: number;
  /** Whether to enclose the monogram in an engineered squircle container */
  withBadge?: boolean;
  /** Pure monochrome mode (strips neon lime accent and uses currentColor) */
  mono?: boolean;
  /** For wordmark/navbar: whether to display the engineering subtitle */
  showSubtitle?: boolean;
  /** Custom subtitle text (defaults to "Software Engineer") */
  subtitle?: string;
  /** Additional CSS class names */
  className?: string;
  /** Optional link destination if clickable (navbar defaults to /portfolio) */
  href?: string;
  /** Optional click handler for anchor Link */
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  /** Additional accessible label */
  ariaLabel?: string;
}

/**
 * Geometric Vector CR Monogram SVG
 * Scalable across 16px to 512px with mathematical precision.
 */
export function CRMonogramSvg({
  size = 32,
  mono = false,
  withBadge = false,
  className = "",
}: {
  size?: number;
  mono?: boolean;
  withBadge?: boolean;
  className?: string;
}) {
  const gradId = useId();
  const width = Math.round((size * 56) / 36);

  return (
    <svg
      width={withBadge ? size : width}
      height={size}
      viewBox={withBadge ? "0 0 64 64" : "0 0 56 36"}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 select-none ${className}`}
      aria-hidden="true"
    >
      {!mono && (
        <defs>
          <linearGradient
            id={gradId}
            x1={withBadge ? "28" : "24"}
            y1={withBadge ? "16" : "2"}
            x2={withBadge ? "54" : "52"}
            y2={withBadge ? "48" : "34"}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#9A8CFF" />
            <stop offset="55%" stopColor="#7B6BFF" />
            <stop offset="100%" stopColor="#5B46E8" />
          </linearGradient>
        </defs>
      )}

      {withBadge && (
        <rect
          width="64"
          height="64"
          rx="14"
          className="fill-[var(--bg-surface-elevated)] stroke-[var(--border-subtle)] transition-colors group-hover:stroke-[var(--acc)]"
          strokeWidth="1.5"
        />
      )}

      <g transform={withBadge ? "translate(4, 14)" : undefined}>
        {/* Geometric 'C' */}
        <path
          d="M25.5 3H14C6.8 3 2 8.2 2 15.5C2 22.8 6.8 28 14 28H23L27.8 22H14.5C10.3 22 7.8 19.4 7.8 15.5C7.8 11.6 10.3 9 14.5 9H20.8L25.5 3Z"
          fill="currentColor"
        />

        {/* Interlocking 'R' Bowl */}
        <path
          d="M27.6 3H39.8C46.2 3 50.6 6.8 50.6 12.2C50.6 17 47.2 20.3 42.3 21.1L36.8 15.4H39.8C42.9 15.4 44.5 14 44.5 12.2C44.5 10.3 42.9 9 39.8 9H22.9L27.6 3Z"
          fill={mono ? "currentColor" : `url(#${gradId})`}
        />

        {/* Interlocking 'R' Diagonal Leg */}
        <path
          d="M25.5 18.2H33.8L49.5 33H40.3L25.5 18.2Z"
          fill={mono ? "currentColor" : `url(#${gradId})`}
        />
      </g>
    </svg>
  );
}

/**
 * Full Brand Lockup (CR Monogram | CHIRANJEEV RASTOGI) for Footer use.
 */
export function CRFullLogo({
  size = 32,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <div className={`inline-flex items-center gap-3.5 select-none ${className}`}>
      <CRMonogramSvg size={size} />
      <span
        aria-hidden="true"
        className="h-8 w-px bg-[var(--line-strong)] shrink-0"
      />
      <div className="flex flex-col text-left leading-none">
        <span className="text-[13px] sm:text-[14px] font-semibold tracking-[0.26em] text-[var(--text)] uppercase">
          CHIRANJEEV
        </span>
        <span className="mt-1.5 text-[11px] sm:text-[12px] font-medium tracking-[0.34em] text-[var(--acc-text)] uppercase">
          RASTOGI
        </span>
      </div>
    </div>
  );
}

/**
 * Universal Brand Identity Component for Chiranjeev Rastogi
 */
export function CRLogo({
  variant = "monogram",
  size,
  withBadge = true,
  mono = false,
  showSubtitle = false,
  subtitle = "Software Engineer",
  className = "",
  href,
  onClick,
  ariaLabel = "Chiranjeev Rastogi - Home",
}: CRLogoProps) {
  // 0. Full Lockup Variant (Footer)
  if (variant === "full") {
    return <CRFullLogo size={size ?? 32} className={className} />;
  }

  // 1. Loading Screen Variant
  if (variant === "loader") {
    const loaderSize = size ?? 64;
    return (
      <div
        className={`relative flex flex-col items-center justify-center ${className}`}
        aria-label="Chiranjeev Rastogi Brand System Initializing"
      >
        {/* Squircle Emblem Container */}
        <div className="relative p-2.5 rounded-2xl bg-[var(--surf)] border border-[var(--border-subtle)]">
          <CRMonogramSvg size={loaderSize} mono={mono} />
        </div>

        {/* Wordmark below loader emblem */}
        <div className="mt-3 text-center">
          <span className="text-sm font-medium text-[var(--text-primary)] block">
            Chiranjeev Rastogi
          </span>
          <span className="text-xs text-[var(--mute)] mt-0.5 block">
            Software Engineer
          </span>
        </div>
      </div>
    );
  }

  // 2. Navbar Variant
  if (variant === "navbar") {
    const navSize = size ?? 28;
    const content = (
      <div className={`flex items-center gap-2.5 group cursor-pointer ${className}`}>
        <div className="rounded-lg overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] flex items-center justify-center p-1 group-hover:border-[var(--border-strong)] transition-colors">
          <CRMonogramSvg size={navSize} mono={mono} />
        </div>
        <div className="flex flex-col">
          <span className="font-medium text-sm text-[var(--text-primary)] leading-tight">
            Chiranjeev Rastogi
          </span>
          {showSubtitle && (
            <span className="text-[11px] text-[var(--text-tertiary)] group-hover:text-[var(--acc-text)] transition-colors leading-tight">
              {subtitle}
            </span>
          )}
        </div>
      </div>
    );

    if (href) {
      return (
        <Link href={href} onClick={onClick} aria-label={ariaLabel}>
          {content}
        </Link>
      );
    }

    return content;
  }

  // 3. Wordmark Variant (Used in Footer, Detail Hero, Posters)
  if (variant === "wordmark") {
    const wmSize = size ?? 36;
    const content = (
      <div className={`flex items-center gap-3 group ${className}`}>
        {withBadge ? (
          <div className="rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] flex items-center justify-center p-1.5 group-hover:border-[var(--border-strong)] transition-colors">
            <CRMonogramSvg size={wmSize} mono={mono} />
          </div>
        ) : (
          <CRMonogramSvg size={wmSize} mono={mono} />
        )}
        <div className="flex flex-col">
          <span className="font-medium text-base text-[var(--text-primary)]">
            Chiranjeev Rastogi
          </span>
          {showSubtitle && (
            <span className="text-xs text-[var(--text-secondary)]">
              {subtitle}
            </span>
          )}
        </div>
      </div>
    );

    if (href) {
      return (
        <Link href={href} onClick={onClick} aria-label={ariaLabel}>
          {content}
        </Link>
      );
    }

    return content;
  }

  // 4. Favicon / Monogram Base Variant
  const baseSize = size ?? 32;
  const monogramContent = (
    <div
      className={`inline-flex items-center justify-center text-[var(--text-primary)] ${className}`}
    >
      <CRMonogramSvg
        size={baseSize}
        mono={mono}
        withBadge={withBadge}
      />
    </div>
  );

  if (href) {
    return (
      <Link href={href} onClick={onClick} aria-label={ariaLabel}>
        {monogramContent}
      </Link>
    );
  }

  return monogramContent;
}
