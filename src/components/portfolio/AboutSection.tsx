import { Container } from "@/components/ui/Container";
import { CertificationItem, EducationItem } from "@/types/education";
import { Award, GraduationCap } from "lucide-react";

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
        <div data-reveal="" className="mb-8 min-[901px]:mb-10">
          <span className="block font-medium text-[12px] tracking-[0.14em] uppercase text-[var(--acc)]">
            About
          </span>
          <h2 className="text-[clamp(30px,5vw,50px)] font-bold leading-[1.1] tracking-[-0.03em] mt-[10px] mb-[14px] text-[var(--text)]">
            Clean interfaces on{" "}
            <em className="not-italic text-gradient-accent">reliable</em> systems.
          </h2>
        </div>

        {/* 6-Column Bento Grid */}
        <div className="grid grid-cols-6 gap-4 sm:gap-5">
          {/* Wide Narrative Biography Card */}
          <div
            data-reveal=""
            style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
            className="col-span-6 rounded-[24px] bg-[var(--surf)] border border-[var(--line)] hover:border-[var(--acc)]/45 transition-colors p-6 sm:p-7 text-[var(--sec)] leading-[1.65] space-y-3.5 text-[15px]"
          >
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
              Alongside that, I build independent, engineering-focused web
              applications such as Nimbus Weather, combining Next.js 16, React
              Query, MapLibre GL radar rendering, and strict data-integrity
              guards.
            </p>
          </div>

          {/* MCA — Ongoing (RD Engineering College) */}
          <div
            data-reveal=""
            style={{ "--reveal-delay": "100ms" } as React.CSSProperties}
            className="col-span-6 min-[901px]:col-span-2 rounded-[24px] bg-[var(--surf)] border border-[var(--line)] hover:border-[var(--acc)]/45 transition-colors p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="w-9 h-9 rounded-[11px] bg-[var(--surf-2)] border border-[var(--line)] grid place-items-center text-[var(--text)] shrink-0">
                  <GraduationCap className="w-4 h-4" strokeWidth={1.8} />
                </span>
                <span className="text-[11px] font-medium text-[var(--acc2)] border border-[var(--acc2)]/50 bg-[var(--acc2)]/10 px-2.5 py-0.5 rounded-full">
                  Pursuing
                </span>
              </div>
              <h3 className="text-[19px] font-bold text-[var(--text)] m-0 mb-1.5 tracking-[-0.015em]">
                MCA
              </h3>
              <p className="text-[14px] text-[var(--sec)] m-0 leading-[1.55]">
                {mcaItem?.institution ?? "RD Engineering College"}
              </p>
            </div>
            <span className="block text-[11.5px] text-[var(--sec)]/85 mt-4 pt-3 border-t border-[var(--line)]/60">
              {mcaItem?.period
                ? `Started ${mcaItem.period.replace(/\s*[—–-].*/, "")}`
                : "Started 2026"}
            </span>
          </div>

          {/* BCA — Chaudhary Charan Singh University */}
          <div
            data-reveal=""
            style={{ "--reveal-delay": "160ms" } as React.CSSProperties}
            className="col-span-6 min-[901px]:col-span-2 rounded-[24px] bg-[var(--surf)] border border-[var(--line)] hover:border-[var(--acc)]/45 transition-colors p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="w-9 h-9 rounded-[11px] bg-[var(--surf-2)] border border-[var(--line)] grid place-items-center text-[var(--text)] shrink-0">
                  <GraduationCap className="w-4 h-4" strokeWidth={1.8} />
                </span>
                <span className="text-[11px] font-medium text-[var(--sec)] border border-[var(--line)] bg-[var(--surf-2)] px-2.5 py-0.5 rounded-full">
                  Completed
                </span>
              </div>
              <h3 className="text-[19px] font-bold text-[var(--text)] m-0 mb-1.5 tracking-[-0.015em]">
                BCA
              </h3>
              <p className="text-[14px] text-[var(--sec)] m-0 leading-[1.55]">
                {bcaItem?.institution ??
                  "Chaudhary Charan Singh University (CCSU)"}
              </p>
            </div>
            <span className="block text-[11.5px] text-[var(--sec)]/85 mt-4 pt-3 border-t border-[var(--line)]/60">
              2023 &ndash; 2026
            </span>
          </div>

          {/* Courses — Core Java & Artificial Intelligence */}
          <div
            data-reveal=""
            style={{ "--reveal-delay": "220ms" } as React.CSSProperties}
            className="col-span-6 min-[901px]:col-span-2 rounded-[24px] bg-[var(--surf)] border border-[var(--line)] hover:border-[var(--acc)]/45 transition-colors p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="w-9 h-9 rounded-[11px] bg-[var(--surf-2)] border border-[var(--line)] grid place-items-center text-[var(--text)] shrink-0">
                  <Award className="w-4 h-4" strokeWidth={1.8} />
                </span>
                <span className="text-[11px] font-medium text-[var(--sec)] border border-[var(--line)] bg-[var(--surf-2)] px-2.5 py-0.5 rounded-full">
                  Certifications
                </span>
              </div>
              <h3 className="text-[19px] font-bold text-[var(--text)] m-0 mb-2 tracking-[-0.015em]">
                Courses
              </h3>
              <ul className="space-y-1.5 m-0 p-0 list-none text-[13.5px] text-[var(--sec)] leading-[1.5]">
                {certifications.map((cert) => (
                  <li key={cert.id} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--acc)] mt-1.5 shrink-0" />
                    <span>
                      {cert.title} &mdash; {cert.issuer}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
