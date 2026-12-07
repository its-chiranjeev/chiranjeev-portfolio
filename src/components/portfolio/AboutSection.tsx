import type React from "react";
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
      className="py-[64px] min-[901px]:py-[92px] border-b border-[var(--line)] overflow-x-clip"
    >
      <Container size="reference">
        {/* Reference Eyebrow & Editorial Heading */}
        <div
          data-reveal=""
          data-reveal-dir="left"
          className="mb-8 min-[901px]:mb-12"
        >
          <span className="block font-medium text-[12px] tracking-[0.14em] uppercase text-[var(--acc)]">
            About
          </span>
          <h2 className="text-[clamp(30px,5vw,50px)] font-bold leading-[1.1] tracking-[-0.03em] mt-[10px] mb-0 text-[var(--text)]">
            Clean interfaces on{" "}
            <em className="not-italic text-gradient-accent">reliable</em> systems.
          </h2>
        </div>

        {/* 2-Column Editorial Split: Left Narrative on Canvas, Right Credential Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-12 items-start">
          {/* Left Column: Narrative Biography directly on the canvas */}
          <div
            data-reveal=""
            data-reveal-dir="left"
            style={{ "--reveal-delay": "60ms" } as React.CSSProperties}
            className="text-[var(--sec)] leading-[1.75] space-y-5 text-[15.5px] sm:text-[16px] max-w-[600px]"
          >
            <p className="m-0">
              I&rsquo;m a Software Engineer and Full-Stack Developer based in
              Ghaziabad, India. My work covers complete web applications: React
              and Next.js interfaces, Node.js server architectures, RESTful APIs
              and transactional database systems.
            </p>
            <p className="m-0">
              During my internship at Digixito Media Pvt. Ltd., I worked on the
              backend of Poojawala and HiChandra: multi-role authentication
              (RBAC), booking lifecycles, Razorpay payments, RazorpayX payouts
              and automated PDF tax invoices.
            </p>
            <p className="m-0">
              Alongside that, I build independent, engineering-focused web
              applications such as Nimbus Weather, combining Next.js 16, React
              Query, MapLibre GL radar rendering, and strict data-integrity
              guards.
            </p>
          </div>

          {/* Right Column: Stacked Education & Certifications Cards */}
          <div className="space-y-4">
            {/* MCA — Pursuing */}
            <div
              data-reveal=""
              data-reveal-dir="right"
              style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
              className="rounded-[20px] bg-[var(--surf)] border border-[var(--line)] hover:border-[var(--line-strong)] transition-colors p-5 sm:p-6"
            >
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.12em] uppercase text-[var(--acc2)]">
                  <GraduationCap className="w-3.5 h-3.5" strokeWidth={1.8} />
                  <span>Pursuing</span>
                </span>
                <span className="text-[12px] text-[var(--sec)] tabular-nums">
                  {mcaItem?.period
                    ? `Started ${mcaItem.period.replace(/\s*[—–-].*/, "")}`
                    : "Started 2026"}
                </span>
              </div>
              <h3 className="text-[22px] font-bold text-[var(--text)] m-0 mb-1 tracking-[-0.02em]">
                MCA
              </h3>
              <p className="text-[14px] text-[var(--sec)] m-0 leading-[1.5]">
                {mcaItem?.institution ??
                  "Dr. A.P.J. Abdul Kalam Technical University (AKTU)"}
              </p>
            </div>

            {/* BCA — Completed */}
            <div
              data-reveal=""
              data-reveal-dir="right"
              style={{ "--reveal-delay": "150ms" } as React.CSSProperties}
              className="rounded-[20px] bg-[var(--surf)] border border-[var(--line)] hover:border-[var(--line-strong)] transition-colors p-5 sm:p-6"
            >
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.12em] uppercase text-[var(--acc-text)]">
                  <GraduationCap className="w-3.5 h-3.5" strokeWidth={1.8} />
                  <span>Completed</span>
                </span>
                <span className="text-[12px] text-[var(--sec)] tabular-nums">
                  {bcaItem?.period ?? "2023 — 2026"}
                </span>
              </div>
              <h3 className="text-[22px] font-bold text-[var(--text)] m-0 mb-1 tracking-[-0.02em]">
                BCA
              </h3>
              <p className="text-[14px] text-[var(--sec)] m-0 leading-[1.5]">
                {bcaItem?.institution ??
                  "Chaudhary Charan Singh University (CCSU)"}
              </p>
            </div>

            {/* Certifications */}
            <div
              data-reveal=""
              data-reveal-dir="right"
              style={{ "--reveal-delay": "220ms" } as React.CSSProperties}
              className="rounded-[20px] bg-[var(--surf)] border border-[var(--line)] hover:border-[var(--line-strong)] transition-colors p-5 sm:p-6"
            >
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.12em] uppercase text-[var(--acc-text)] mb-3">
                <Award className="w-3.5 h-3.5" strokeWidth={1.8} />
                <span>Certifications</span>
              </span>
              <ul className="space-y-2 m-0 p-0 list-none text-[14px] text-[var(--sec)] leading-[1.5]">
                {certifications.map((cert) => (
                  <li key={cert.id} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--acc)] mt-2 shrink-0" />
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
