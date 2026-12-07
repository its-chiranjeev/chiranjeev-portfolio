import { Container } from "@/components/ui/Container";

interface ExperienceEntryConfig {
  id: string;
  meta: string;
  role: string;
  companyLine?: string;
  highlights: string[];
  technologies: string[];
}

const REFERENCE_EXPERIENCES: ExperienceEntryConfig[] = [
  {
    id: "digixito-internship",
    meta: "PROFESSIONAL INTERNSHIP · COMPLETED 20 NOVEMBER 2026 · NOIDA (ON-SITE)",
    role: "Node.js Backend Developer Intern",
    companyLine: "Digixito Media Pvt. Ltd. · 6 months",
    highlights: [
      "Built modular REST endpoints for Poojawala and HiChandra with NestJS, TypeScript, PostgreSQL and TypeORM.",
      "Implemented stateless JWT authentication with role-based access control for Customer, Service Provider and Admin.",
      "Developed transactional booking flows: availability checks, paginated queries, search filtering and DTO validation.",
      "Integrated Razorpay payment links with HMAC-SHA256 webhook reconciliation for order and booking state transitions.",
      "Built PDF invoice rendering with headless Puppeteer and AWS S3 presigned URL uploads for KYC documents.",
      "Documented APIs with Swagger/OpenAPI and verified payloads with Postman.",
    ],
    technologies: [
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "TypeORM",
      "JWT",
      "Razorpay",
      "AWS S3",
      "Puppeteer",
    ],
  },
  {
    id: "independent-engineering",
    meta: "INDEPENDENT DEVELOPMENT · 2024 – PRESENT · GHAZIABAD",
    role: "Software Engineer, Independent Projects",
    highlights: [
      "Architected and open-sourced a REST service with NestJS, PostgreSQL, TypeORM and automated migrations.",
      "Added Jest unit tests and Supertest HTTP tests.",
      "Applied rate limiting (@nestjs/throttler), Helmet headers, CORS controls and strict DTO validation.",
      "Maintained interactive Swagger/OpenAPI documentation.",
    ],
    technologies: ["Next.js", "NestJS", "Jest", "Supertest", "Swagger"],
  },
];

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-[64px] min-[901px]:py-[92px] border-b border-[var(--line)] overflow-x-clip"
    >
      <Container size="reference">
        {/* Reference Eyebrow & Editorial Heading */}
        <div data-reveal="" data-reveal-dir="left" className="mb-8 min-[901px]:mb-10">
          <span className="block font-medium text-[12px] tracking-[0.14em] uppercase text-[var(--acc)]">
            Experience
          </span>
          <h2 className="text-[clamp(30px,5vw,50px)] font-bold leading-[1.1] tracking-[-0.03em] mt-[10px] mb-[14px] text-[var(--text)]">
            Engineering in{" "}
            <em className="not-italic text-gradient-accent">production.</em>
          </h2>
        </div>

        {/* Reference Vertical Timeline (.tl) */}
        <div className="relative pl-6 sm:pl-[30px] border-l-2 border-[var(--line)] ml-2 sm:ml-[6px]">
          {REFERENCE_EXPERIENCES.map((exp, idx) => (
            <div
              key={exp.id}
              data-reveal=""
              data-reveal-dir={idx % 2 === 0 ? "left" : "right"}
              style={{ "--reveal-delay": `${idx * 90}ms` } as React.CSSProperties}
              className="relative mb-6 sm:mb-[30px] last:mb-0 before:content-[''] before:absolute before:-left-[32px] sm:before:-left-[39px] before:top-2 before:w-3.5 before:h-3.5 sm:before:w-4 sm:before:h-4 before:rounded-full before:bg-[var(--bg)] before:border-[3px] before:border-[var(--acc)]"
            >
              <div className="rounded-[24px] bg-[var(--surf)] border border-[var(--line)] hover:border-[var(--acc)]/45 transition-colors p-5 sm:p-7 min-w-0">
                {/* Metadata Line */}
                <div className="text-[11px] sm:text-[12px] text-[var(--sec)] mb-2 leading-relaxed break-words">
                  {exp.meta}
                </div>

                {/* Role & Company */}
                <h3 className="text-[19px] sm:text-[24px] font-bold text-[var(--text)] m-0 tracking-[-0.02em] leading-snug break-words">
                  {exp.role}
                </h3>
                {exp.companyLine && (
                  <p className="my-1 text-[var(--acc)] font-medium text-[14px] sm:text-[15px] break-words">
                    {exp.companyLine}
                  </p>
                )}

                {/* Verified Contributions List (ul.pts) */}
                <ul className="list-disc pl-4 sm:pl-[18px] text-[var(--sec)] my-3 sm:my-[14px] space-y-2 sm:space-y-[7px] text-[14px] sm:text-[15px] leading-[1.65]">
                  {exp.highlights.map((highlight, index) => (
                    <li key={index}>{highlight}</li>
                  ))}
                </ul>

                {/* Technology Tags */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] sm:text-[11.5px] px-2.5 py-1 rounded-full bg-[var(--surf-2)] border border-[var(--line)] text-[var(--sec)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
