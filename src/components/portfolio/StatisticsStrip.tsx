import { Container } from "@/components/ui/Container";

interface StatItem {
  value: string;
  label: string;
  accent?: boolean;
}

interface StatisticsStripProps {
  internshipDuration: string;
  featuredProjectCount: number;
  skillCount: number;
  degreeCode: string;
  degreeSubtitle: string;
}

export function StatisticsStrip({
  internshipDuration,
  featuredProjectCount,
  skillCount,
  degreeCode,
  degreeSubtitle,
}: StatisticsStripProps) {
  const stats: StatItem[] = [
    {
      value: internshipDuration,
      label: "Backend Developer Internship",
    },
    {
      value: String(featuredProjectCount).padStart(2, "0"),
      label: "Featured Projects",
      accent: true,
    },
    {
      value: String(skillCount),
      label: "Verified Technical Skills",
    },
    {
      value: degreeCode,
      label: degreeSubtitle,
    },
  ];

  return (
    <section
      aria-label="Key Engineering Metrics"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
    >
      <Container size="wide">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[var(--border-subtle)]">
          {stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`py-7 sm:py-9 ${
                idx % 2 === 1 ? "pl-6 md:pl-8" : "pr-6 md:pr-8"
              } ${idx > 0 ? "md:px-8" : "md:pr-8"} ${
                idx === stats.length - 1 ? "md:pr-0" : ""
              }`}
            >
              <div
                className={`text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-[-0.03em] leading-none tabular-nums mb-2 ${
                  stat.accent
                    ? "text-[var(--acc-text)]"
                    : "text-[var(--text-primary)]"
                }`}
              >
                {stat.value}
              </div>
              <p className="text-xs sm:text-sm font-mono text-[var(--text-tertiary)]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
