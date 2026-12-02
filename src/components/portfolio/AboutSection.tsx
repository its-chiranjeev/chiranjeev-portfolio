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
  const mcaItem = education.find((item) => item.id === "mca-aktu");
  const bcaItem = education.find((item) => item.id === "bca-ccsu");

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
          <div className="col-span-6 rounded-[22px] bg-[var(--surf)] border border-[var(--line)] p-[26px] text-[var(--sec)] leading-[1.6] space-y-3">
            <p>
              I&rsquo;m a Software Engineer and Full-Stack Developer based in
              Ghaziabad, India. My work covers complete web applications: React
              and Next.js interfaces, Node.js server architectures, RESTful APIs
              and transactional database systems.
            </p>
            <p>
              During my internship at Digixito Media Pvt. Ltd., I worked on the
              backend of Poojawala and HiChandra: multi-role authentication
              (RBAC), booking lifecycles, Razorpay payments, RazorpayX payouts
              and automated PDF tax invoices.
            </p>
            <p>
              Alongside that, I maintain independent, test-covered backends such
              as an open-source NestJS URL Shortener, with schema migrations,
              Jest and Supertest suites and OpenAPI documentation.
            </p>
          </div>

          {/* .c-b: MCA — Ongoing (RD Engineering College) */}
          <div className="col-span-6 min-[901px]:col-span-2 rounded-[22px] bg-[var(--surf)] border border-[var(--line)] p-[26px]">
            <h3 className="text-[19px] font-bold text-[var(--text)] m-0 mb-2 flex items-center flex-wrap gap-2">
              <span>MCA</span>
              <span className="font-mono text-[12px] font-normal text-[var(--acc2)] border border-[var(--acc2)] px-[10px] py-[2px] rounded-full">
                Ongoing
              </span>
            </h3>
            <p className="text-[var(--sec)] m-0 leading-[1.6]">
              {mcaItem?.institution ?? "RD Engineering College"}
              <br />
              {mcaItem?.period
                ? `Started ${mcaItem.period.replace(/\s*[—–-].*/, "")}`
                : "Started 2026"}
            </p>
          </div>

          {/* .c-c: BCA — Chaudhary Charan Singh University */}
          <div className="col-span-6 min-[901px]:col-span-2 rounded-[22px] bg-[var(--surf)] border border-[var(--line)] p-[26px]">
            <h3 className="text-[19px] font-bold text-[var(--text)] m-0 mb-2">
              BCA
            </h3>
            <p className="text-[var(--sec)] m-0 leading-[1.6]">
              {bcaItem?.institution ??
                "Chaudhary Charan Singh University (CCSU)"}
              <br />
              2023 &ndash; 2026 &middot; Completed
              <br />
              Data Structures, OOP (Java/C++), RDBMS, Web Technologies.
            </p>
          </div>

          {/* .c-d: Courses — Core Java & Artificial Intelligence */}
          <div className="col-span-6 min-[901px]:col-span-2 rounded-[22px] bg-[var(--surf)] border border-[var(--line)] p-[26px]">
            <h3 className="text-[19px] font-bold text-[var(--text)] m-0 mb-2">
              Courses
            </h3>
            <p className="text-[var(--sec)] m-0 leading-[1.6]">
              {certifications.map((cert, index) => (
                <span key={cert.id}>
                  {index > 0 && <br />}
                  {cert.title} &mdash; {cert.issuer}
                </span>
              ))}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
