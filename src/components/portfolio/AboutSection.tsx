import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CertificationItem, EducationItem } from "@/types/education";
import { Award, Code, Cpu, Database, GraduationCap, Shield } from "lucide-react";

interface AboutSectionProps {
  education: EducationItem[];
  certifications: CertificationItem[];
}

export function AboutSection({ education, certifications }: AboutSectionProps) {
  const verifiedEducation = education.filter((item) => item.id === "bca-ccsu");
  const pillars = [
    {
      icon: Cpu,
      title: "Full-Stack Architecture",
      description:
        "Next.js and React interfaces backed by modular NestJS and Node.js server pipelines.",
    },
    {
      icon: Database,
      title: "Relational Modeling",
      description:
        "Structured PostgreSQL schemas with TypeORM migrations and optimized queries.",
    },
    {
      icon: Code,
      title: "Service & API Design",
      description:
        "Domain-driven modules, DTO request validation, and documented REST contracts.",
    },
    {
      icon: Shield,
      title: "Defensive Security",
      description:
        "Stateless JWT sessions, RBAC route guards, CSRF protection, Helmet, and rate limiting.",
    },
  ];

  return (
    <section id="about" className="py-20 sm:py-24 border-b border-[var(--border-subtle)]">
      <Container size="wide">
        <div className="mb-10 sm:mb-12 max-w-3xl">
          <SectionHeading badge="About" title="" className="mb-0" />
          <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.06] text-[var(--text-primary)]">
            Clean interfaces on top of{" "}
            <em className="serif text-[var(--acc-text)] not-italic">reliable</em>{" "}
            systems.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Narrative Biography + Consolidated BCA Education */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-5 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-[65ch]">
              <p>
                I am a{" "}
                <strong className="text-[var(--text-primary)] font-medium">
                  Software Engineer and Full-Stack Developer
                </strong>{" "}
                based in Ghaziabad, India. My engineering work focuses on building
                complete web applications—from React and Next.js interfaces to
                Node.js server architectures, RESTful APIs, and transactional
                database systems.
              </p>
              <p>
                During my internship at{" "}
                <strong className="text-[var(--text-primary)] font-medium">
                  Digixito Media Pvt. Ltd.
                </strong>
                , I contributed individual backend engineering across{" "}
                <span className="text-[var(--text-primary)] font-mono text-sm">
                  Poojawala
                </span>{" "}
                and{" "}
                <span className="text-[var(--text-primary)] font-mono text-sm">
                  HiChandra
                </span>
                : multi-role authentication (RBAC), booking lifecycles, Razorpay
                payments, RazorpayX payouts, and automated PDF tax invoice
                pipelines.
              </p>
              <p>
                In parallel, I develop and maintain independent, test-covered
                backend systems such as my open-source{" "}
                <strong className="text-[var(--text-primary)] font-medium">
                  NestJS URL Shortener
                </strong>
                , applying strict schema migrations, automated Jest and Supertest
                test suites, and OpenAPI contract documentation.
              </p>
            </div>

            {/* Integrated BCA Education & Verified Certifications */}
            <div className="pt-6 border-t border-[var(--border-subtle)] space-y-4 max-w-[65ch]">
              <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-tertiary)]">
                <GraduationCap
                  className="w-4 h-4 text-[var(--mute)]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>Education</span>
              </div>

              {verifiedEducation.map((item) => (
                <div
                  key={item.id}
                  className="p-5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-medium text-[var(--text-primary)]">
                        {item.degree}
                      </h3>
                      <p className="font-mono text-xs text-[var(--acc-text)] mt-0.5">
                        {item.institution}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs font-mono tabular-nums text-[var(--text-tertiary)]">
                        {item.period}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-[11px] font-mono text-[var(--text-secondary)]">
                        {item.status}
                      </span>
                    </div>
                  </div>

                  {item.highlights && item.highlights.length > 0 && (
                    <ul className="space-y-1.5 text-sm text-[var(--text-secondary)] pt-2 border-t border-[var(--border-subtle)]">
                      {item.highlights.map((highlight, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-2 leading-relaxed"
                        >
                          <span className="text-[var(--acc-text)] font-mono text-xs mt-1 shrink-0">
                            &rsaquo;
                          </span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              {certifications.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {certifications.map((cert) => (
                    <div
                      key={cert.id}
                      className="p-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-start gap-2.5"
                    >
                      <Award
                        className="w-4 h-4 text-[var(--mute)] mt-0.5 shrink-0"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[var(--text-primary)] truncate">
                          {cert.title}
                        </p>
                        <p className="font-mono text-xs text-[var(--text-tertiary)]">
                          {cert.issuer}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Compact 2x2 Bento Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <Card
                  key={pillar.title}
                  className="p-5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--acc)]/50 transition-colors rounded-2xl flex flex-col justify-between"
                >
                  <div>
                    <div className="w-9 h-9 rounded-lg bg-[var(--acc-muted)] border border-[var(--acc)]/20 text-[var(--acc-text)] flex items-center justify-center mb-4">
                      <Icon className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-medium text-[var(--text-primary)] mb-1.5">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
