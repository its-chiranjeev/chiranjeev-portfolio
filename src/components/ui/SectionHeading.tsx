import { cn } from "@/lib/utils";
import React from "react";

interface SectionHeadingProps {
  badge?: string;
  number?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  badge,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-10",
        align === "center" ? "text-center max-w-2xl mx-auto" : "max-w-3xl",
        className
      )}
    >
      {badge && (
        <div
          className={cn(
            "flex items-center gap-3 mb-3 text-xs font-mono text-[var(--acc-text)]",
            align === "center" ? "justify-center" : "justify-start"
          )}
        >
          <span className="h-px w-5 bg-[var(--acc)]/50" aria-hidden="true" />
          <span>
            {badge.charAt(0).toUpperCase() + badge.slice(1).toLowerCase()}
          </span>
        </div>
      )}

      <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-[var(--text-primary)] leading-tight">
        {title}
      </h2>

      {description && (
        <p className="mt-3 text-base text-[var(--text-secondary)] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
