import { Container } from "@/components/ui/Container";
import { ExperienceItem } from "@/types/experience";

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

interface ExperienceSectionProps {
  experiences?: ExperienceItem[];
}

export function ExperienceSection({ experiences: _ }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="py-[64px] min-[901px]:py-[92px] border-b border-[var(--line)]"
    >
      <Container size="reference">
        {/* Reference Eyebrow & Editorial Heading */}
        <div className="mb-8 min-[901px]:mb-10">
          <span className="block font-mono font-medium text-[12px] tracking-[0.14em] uppercase text-[var(--acc)]">
            Experience
          </span>
          <h2 className="text-[clamp(30px,5vw,50px)] font-bold leading-[1.1] tracking-[-0.03em] mt-[10px] mb-[14px] text-[var(--text)]">
            Engineering in{" "}
            <em className="not-italic text-[var(--acc)]">production.</em>
          </h2>
        </div>

        {/* Reference Vertical Timeline (.tl) */}
        <div className="relative pl-[30px] border-l-2 border-[var(--line)] ml-[6px]">
          {REFERENCE_EXPERIENCES.map((exp) => (
            <div
              key={exp.id}
              className="relative mb-[30px] last:mb-0 before:content-[''] before:absolute before:-left-[39px] before:top-2 before:w-4 before:h-4 before:rounded-full before:bg-[var(--bg)] before:border-[3px] before:border-[var(--acc)]"
            >
              <div className="rounded-[22px] bg-[var(--surf)] border border-[var(--line)] p-[26px]">
                {/* Metadata Line */}
                <div className="font-mono text-[12px] text-[var(--sec)] mb-2 leading-relaxed">
                  {exp.meta}
                </div>

                {/* Role & Company */}
                <h3 className="text-[22px] sm:text-[24px] font-bold text-[var(--text)] m-0 tracking-[-0.02em]">
                  {exp.role}
                </h3>
                {exp.companyLine && (
                  <p className="my-1 text-[var(--acc)] font-medium text-[15px]">
                    {exp.companyLine}
                  </p>
                )}

                {/* Verified Contributions List (ul.pts) */}
                <ul className="list-disc pl-[18px] text-[var(--sec)] my-[14px] space-y-[7px] text-[15px] leading-[1.6]">
                  {exp.highlights.map((highlight, index) => (
                    <li key={index}>{highlight}</li>
                  ))}
                </ul>

                {/* Text-Only Technology Tags (.tags) */}
                <div className="flex flex-wrap gap-[6px]">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[12px] px-[10px] py-[4px] rounded-[8px] bg-[var(--soft)] text-[var(--text)]"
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
