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
      label: "Backend developer internship",
    },
    {
      value: String(featuredProjectCount).padStart(2, "0"),
      label: "Featured projects",
      accent: true,
    },
    {
      value: String(skillCount),
      label: "Verified technical skills",
    },
    {
      value: degreeCode,
      label: degreeSubtitle,
    },
  ];

  return (
    <section
      aria-label="Key Engineering Metrics"
      className="py-8 min-[901px]:py-10 border-b border-[var(--line)] bg-[var(--bg)]"
    >
      <Container size="reference">
        <div className="grid grid-cols-2 min-[901px]:grid-cols-4 gap-[14px]">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-[18px] bg-[var(--surf)] border border-[var(--line)] p-[18px] transition-colors hover:border-[var(--acc)]/50"
            >
              <b
                className={`block text-[30px] leading-tight font-bold tracking-[-0.03em] tabular-nums mb-1 ${
                  stat.accent ? "text-[var(--acc)]" : "text-[var(--text)]"
                }`}
              >
                {stat.value}
              </b>
              <small className="block text-[13px] text-[var(--sec)] leading-snug">
                {stat.label}
              </small>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
