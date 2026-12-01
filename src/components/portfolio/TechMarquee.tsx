import { TechLogo } from "@/components/ui/TechLogo";

interface TechMarqueeProps {
  technologies: string[];
}

function MarqueeSequence({
  technologies,
  ariaHidden = false,
}: {
  technologies: string[];
  ariaHidden?: boolean;
}) {
  return (
    <div
      className="flex items-center shrink-0 gap-8 sm:gap-12 pr-8 sm:pr-12"
      aria-hidden={ariaHidden || undefined}
    >
      {technologies.map((tech, index) => {
        const isCobalt = index % 3 === 1;
        return (
          <div
            key={`${tech}-${index}`}
            className="flex items-center gap-8 sm:gap-12 shrink-0"
          >
            <div
              className={`inline-flex items-center gap-3 whitespace-nowrap select-none ${
                isCobalt
                  ? "text-[var(--acc-text)]"
                  : index % 2 === 0
                  ? "text-[var(--text-primary)]"
                  : "text-[var(--text-secondary)]"
              }`}
            >
              <TechLogo
                name={tech}
                className="w-6 h-6 sm:w-7 sm:h-7 shrink-0 opacity-90"
              />
              <span className="text-xl sm:text-2xl md:text-3xl font-medium tracking-[-0.02em]">
                {tech}
              </span>
            </div>
            <span
              className="w-1.5 h-1.5 rounded-full bg-[var(--border-strong)] shrink-0"
              aria-hidden="true"
            />
          </div>
        );
      })}
    </div>
  );
}

export function TechMarquee({ technologies }: TechMarqueeProps) {
  if (technologies.length === 0) return null;

  return (
    <section
      aria-label="Core Technologies Ticker"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 overflow-hidden"
    >
      <div
        tabIndex={0}
        role="region"
        aria-label="Verified technologies marquee. Hover or focus to pause scrolling."
        className="marquee-region py-5 sm:py-7 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--focus-ring)]"
      >
        <div className="marquee-track flex w-max will-change-transform">
          <MarqueeSequence technologies={technologies} />
          <MarqueeSequence technologies={technologies} ariaHidden />
        </div>
      </div>
    </section>
  );
}
