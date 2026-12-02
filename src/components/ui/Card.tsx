import { cn } from "@/lib/utils";
import React from "react";

export type CardVariant = "default" | "editorial";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  elevated?: boolean;
  variant?: CardVariant;
}

export function Card({
  children,
  className,
  elevated = false,
  variant = "default",
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        variant === "editorial"
          ? "rounded-[var(--radius-card)] border border-[var(--line)] bg-[var(--surf)] p-[26px] transition-[border-color,transform] duration-200 hover:border-[var(--line-strong)]"
          : cn(
              "rounded-xl border border-[var(--border-subtle)] p-6 transition-colors duration-150",
              elevated
                ? "bg-[var(--bg-surface-elevated)] border-[var(--border-strong)]"
                : "bg-[var(--bg-surface)] hover:border-[var(--border-strong)]"
            ),
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
