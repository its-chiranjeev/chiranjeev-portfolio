import { Container } from "@/components/ui/Container";
import { CertificationItem, EducationItem } from "@/types/education";

interface AboutSectionProps {
  education: EducationItem[];
  certifications: CertificationItem[];
}

export function AboutSection({
  education,
  certifications,
}: AboutSectionProps) {
  const verifiedBca = education.find((item) => item.id === "bca-ccsu");

  return (
    <section
      id="about"
      className="py-[64px] min-[901px]:py-[92px] border-b border-[var(--line)]"
    >
      <Container size="reference">
        {/* Reference Eyebrow & Editorial Heading */}
        <div className="mb-8 min-[901px]:mb-10">
          <span className="block font-mono font-medium text-[12px] tracking-[0.14em] uppercase text-[var(--acc)]">
            About
          </span>
          <h2 className="text-[clamp(30px,5vw,50px)] font-bold leading-[1.1] tracking-[-0.03em] mt-[10px] mb-[14px] text-[var(--text)]">
            Clean interfaces on{" "}
            <em className="not-italic text-[var(--acc)]">reliable</em> systems.
          </h2>
        </div>

        {/* Reference 6-Column Bento Grid */}
        <div className="grid grid-cols-6 gap-[14px]">
          {/* .c-a: Wide Narrative Biography Card */}
          <div className="col-span-6 rounded-[22px] bg-[var(--surf)] border border-[var(--line)] p-[26px] text-[var(--sec)] leading-[1.65] space-y-3">
            <p>
              I am a{" "}
              <strong className="text-[var(--text)] font-medium">
                Software Engineer and Full-Stack Developer
              </strong>{" "}
              based in Ghaziabad, India. My engineering work focuses on building
              complete web applications—from React and Next.js interfaces to
              Node.js server architectures, RESTful APIs, and transactional
              database systems.
            </p>
            <p>
              During my internship at{" "}
              <strong className="text-[var(--text)] font-medium">
                Digixito Media Pvt. Ltd.
              </strong>
              , I contributed individual backend engineering across Poojawala and
              HiChandra: multi-role authentication (RBAC), booking lifecycles,
              Razorpay payments, RazorpayX payouts, and automated PDF tax
              invoice pipelines.
            </p>
            <p>
              In parallel, I maintain independent, test-covered backend systems
              such as my open-source{" "}
              <strong className="text-[var(--text)] font-medium">
                NestJS URL Shortener
              </strong>
              , with TypeORM schema migrations, Jest and Supertest suites, and
              OpenAPI documentation.
            </p>
          </div>

          {/* .c-b: Verified BCA Education Card (No MCA/AKTU) */}
          <div className="col-span-6 min-[901px]:col-span-2 rounded-[22px] bg-[var(--surf)] border border-[var(--line)] p-[26px] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <h3 className="text-[19px] font-bold text-[var(--text)] m-0">
                  BCA
                </h3>
                <span className="font-mono text-[12px] text-[var(--acc2)] border border-[var(--acc2)] px-2.5 py-0.5 rounded-full">
                  {verifiedBca?.status ?? "Completed"}
                </span>
              </div>
              <p className="text-[14px] text-[var(--text)] font-medium mb-1">
                {verifiedBca?.institution ??
                  "Chaudhary Charan Singh University (CCSU)"}
              </p>
              <p className="font-mono text-[12px] text-[var(--sec)] mb-3">
                {verifiedBca?.period ?? "2023 — 2026"}
              </p>
            </div>
            <p className="text-[14px] text-[var(--sec)] leading-relaxed">
              Data Structures, OOP (Java/C++), Relational Database Management
              Systems (RDBMS), and Web Technologies.
            </p>
          </div>

          {/* .c-c: Verified Certifications Card */}
          <div className="col-span-6 min-[901px]:col-span-2 rounded-[22px] bg-[var(--surf)] border border-[var(--line)] p-[26px] flex flex-col justify-between">
            <div>
              <h3 className="text-[19px] font-bold text-[var(--text)] m-0 mb-3">
                Courses
              </h3>
              <ul className="space-y-2.5 text-[14px] text-[var(--sec)]">
                {certifications.map((cert) => (
                  <li key={cert.id} className="leading-snug">
                    <span className="block text-[var(--text)] font-medium">
                      {cert.title}
                    </span>
                    <span className="font-mono text-[12px] text-[var(--sec)]">
                      {cert.issuer}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* .c-d: Engineering Focus Card */}
          <div className="col-span-6 min-[901px]:col-span-2 rounded-[22px] bg-[var(--surf)] border border-[var(--line)] p-[26px] flex flex-col justify-between">
            <div>
              <h3 className="text-[19px] font-bold text-[var(--text)] m-0 mb-3">
                Core Focus
              </h3>
              <ul className="space-y-1.5 text-[14px] text-[var(--sec)] leading-relaxed">
                <li>Backend &amp; API Architecture</li>
                <li>PostgreSQL &amp; TypeORM Modeling</li>
                <li>JWT, RBAC &amp; Defensive Security</li>
                <li>React &amp; Next.js Interfaces</li>
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
