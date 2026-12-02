interface StatItem {
  value: string;
  label: string;
}

interface StatisticsStripProps {
  internshipDuration: string;
  featuredProjectCount: number;
  skillCount: number;
  platformCount?: number;
}

export function StatisticsStrip({
  internshipDuration,
  featuredProjectCount,
  skillCount,
  platformCount = 2,
}: StatisticsStripProps) {
  const stats: StatItem[] = [
    {
      value: internshipDuration,
      label: "Backend developer internship",
    },
    {
      value: String(featuredProjectCount).padStart(2, "0"),
      label: "Featured projects",
    },
    {
      value: String(skillCount),
      label: "Tech stack",
    },
    {
      value: String(platformCount),
      label: "Production client platforms",
    },
  ];

  return (
    <div
      aria-label="Key Engineering Metrics"
      className="grid grid-cols-2 min-[901px]:grid-cols-4 gap-[14px]"
    >
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-[18px] bg-[var(--surf)] border border-[var(--line)] p-[18px]"
        >
          <b className="block text-[30px] leading-tight font-bold tracking-[-0.03em] tabular-nums text-[var(--text)]">
            {stat.value}
          </b>
          <small className="text-[13px] text-[var(--sec)] leading-snug">
            {stat.label}
          </small>
        </div>
      ))}
    </div>
  );
}
