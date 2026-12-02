import { cn } from "@/lib/utils";
import React from "react";

interface SectionHeadingProps {
  badge?: string;
  number?: string;
  title: string;
  accentWord?: string;
  description?: string;
  align?: "left" | "center";
  variant?: "default" | "editorial";
  className?: string;
}

export function SectionHeading({
  badge,
  title,
  accentWord,
  description,
  align = "left",
  variant = "default",
  className,
}: SectionHeadingProps) {
  if (variant === "editorial") {
    return (
      <div
        className={cn(
          "mb-8 min-[901px]:mb-10",
          align === "center" ? "text-center max-w-2xl mx-auto" : "",
          className
        )}
      >
        {badge && <span className="block editorial-eyebrow">{badge}</span>}
        <h2 className="editorial-heading mt-[10px] mb-[14px] text-[var(--text)]">
          {title}
          {accentWord ? (
            <>
              {" "}
              <em className="not-italic text-gradient-accent">{accentWord}</em>
            </>
          ) : null}
        </h2>
        {description && (
          <p
            className={cn(
              "text-[var(--sec)] leading-[1.6] m-0",
              align === "center" ? "mx-auto max-w-[640px]" : "max-w-[640px]"
            )}
          >
            {description}
          </p>
        )}
      </div>
    );
  }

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
