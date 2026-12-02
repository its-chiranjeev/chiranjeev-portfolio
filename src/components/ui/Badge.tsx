import { cn } from "@/lib/utils";
import React from "react";

export type BadgeVariant =
  | "default"
  | "lime"
  | "accent"
  | "outline"
  | "subtle"
  | "pill";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

export function Badge({
  children,
  variant = "default",
  className,
  ...props
}: BadgeProps) {
  const accentStyle =
    "bg-[var(--acc-muted)] text-[var(--acc-text)] border border-[var(--acc)]/25 font-medium";

  const variantStyles: Record<BadgeVariant, string> = {
    default:
      "bg-[var(--bg-surface-subtle)] text-[var(--text-secondary)] border border-[var(--border-subtle)]",
    lime: accentStyle,
    accent: accentStyle,
    outline:
      "bg-transparent text-[var(--text-primary)] border border-[var(--border-strong)]",
    subtle:
      "bg-[var(--bg-surface-elevated)] text-[var(--text-tertiary)] border border-[var(--border-subtle)]",
    pill: "bg-[var(--surf)] text-[var(--sec)] border border-[var(--line)] rounded-full px-[14px] py-[6px]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-1 rounded-md text-xs font-mono transition-colors",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
