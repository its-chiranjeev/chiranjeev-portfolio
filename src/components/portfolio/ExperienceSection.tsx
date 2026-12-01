"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CertificateModal } from "@/components/ui/CertificateModal";
import { TechLogo } from "@/components/ui/TechLogo";
import { ExperienceCertificate, ExperienceItem } from "@/types/experience";
import { Calendar, Code2, FileText, MapPin, ShieldCheck } from "lucide-react";
import Image from "next/image";

interface ExperienceSectionProps {
  experiences: ExperienceItem[];
}

export function ExperienceSection({ experiences }: ExperienceSectionProps) {
  const [selectedCertificate, setSelectedCertificate] =
    useState<ExperienceCertificate | null>(null);

  return (
    <section
      id="experience"
      className="py-20 sm:py-24 border-b border-[var(--border-subtle)]"
    >
      <Container size="wide">
        <div className="mb-10 sm:mb-12 max-w-3xl">
          <SectionHeading badge="Experience" title="" className="mb-0" />
          <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.06] text-[var(--text-primary)]">
            Engineering in{" "}
            <em className="serif text-[var(--acc-text)] not-italic">
              production.
            </em>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] max-w-[60ch] leading-relaxed">
            Professional backend internship at Digixito Media Pvt. Ltd. alongside
            independent full-stack and API engineering.
          </p>
        </div>

        {/* Editorial Vertical Timeline */}
        <div className="relative space-y-10 sm:pl-12 before:hidden sm:before:block before:absolute before:left-[19px] before:top-3 before:bottom-3 before:w-px before:bg-[var(--border-subtle)]">
          {experiences.map((exp) => {
            const isInternship = exp.employmentType === "Internship";
            return (
              <div key={exp.id} className="relative">
                {/* Timeline Marker Node */}
                <div
                  className={`hidden sm:flex absolute -left-12 top-2 w-10 h-10 rounded-full border items-center justify-center overflow-hidden ${
                    isInternship
                      ? "border-[var(--acc)]/40 bg-[var(--bg-surface)] shadow-sm"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--mute)]"
                  }`}
                >
                  {exp.logo ? (
                    <Image
                      src={exp.logo}
                      alt={`${exp.company} logo`}
                      width={40}
                      height={40}
                      className="w-full h-full object-contain bg-white dark:bg-black p-1.5"
                    />
                  ) : (
                    <Code2 className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  )}
                </div>

                <Card className="p-6 sm:p-8 bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--acc)]/40 transition-colors rounded-2xl">
                  {/* Editorial Header */}
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5 mb-6">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant={isInternship ? "accent" : "default"}>
                          {isInternship
                            ? "Professional Internship"
                            : "Independent Development"}
                        </Badge>
                        {exp.certificate && (
                          <span className="inline-flex items-center gap-1.5 text-xs font-mono py-0.5 px-2.5 rounded-md bg-[var(--acc-muted)] text-[var(--acc-text)] border border-[var(--acc)]/25">
                            <ShieldCheck
                              className="w-3.5 h-3.5 text-[var(--acc-text)] shrink-0"
                              strokeWidth={1.5}
                              aria-hidden="true"
                            />
                            <span>Verified 6-month credential</span>
                          </span>
                        )}
                      </div>

                      <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-[var(--text-primary)]">
                        {exp.role}
                      </h3>

                      <div className="flex items-center gap-2.5">
                        {exp.logo && (
                          <div className="w-5 h-5 rounded overflow-hidden bg-white dark:bg-black border border-[var(--border-subtle)] shrink-0 flex items-center justify-center p-0.5 sm:hidden">
                            <Image
                              src={exp.logo}
                              alt={`${exp.company} logo`}
                              width={20}
                              height={20}
                              className="object-contain"
                            />
                          </div>
                        )}
                        <p className="font-mono text-sm text-[var(--acc-text)] font-medium">
                          {exp.company}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row lg:flex-col lg:items-end gap-1.5 text-xs font-mono text-[var(--text-tertiary)] shrink-0">
                      <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
                        <Calendar
                          className="w-3.5 h-3.5 text-[var(--mute)] shrink-0"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                        <span>{exp.period}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin
                          className="w-3.5 h-3.5 text-[var(--mute)] shrink-0"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                        <span>{exp.location}</span>
                      </span>
                    </div>
                  </div>

                  {/* Summary */}
                  <p className="text-base text-[var(--text-secondary)] leading-relaxed mb-6 max-w-[65ch]">
                    {exp.summary}
                  </p>

                  {/* Key Contributions */}
                  <div className="mb-6">
                    <h4 className="font-mono text-xs text-[var(--text-tertiary)] mb-3">
                      Key contributions
                    </h4>
                    <ul className="space-y-2.5 text-sm sm:text-base text-[var(--text-secondary)] max-w-[68ch]">
                      {exp.highlights.map((highlight, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-2.5 leading-relaxed"
                        >
                          <span className="text-[var(--acc-text)] font-mono text-sm mt-0.5 shrink-0">
                            &rsaquo;
                          </span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Stack Marks & Certificate Action */}
                  <div className="pt-5 border-t border-[var(--border-subtle)] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2 items-center">
                      <span className="text-xs font-mono text-[var(--text-tertiary)] mr-1">
                        Stack:
                      </span>
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-secondary)]"
                        >
                          <TechLogo
                            name={tech}
                            className="w-3.5 h-3.5 text-[var(--acc-text)] shrink-0"
                          />
                          <span>{tech}</span>
                        </span>
                      ))}
                    </div>

                    {exp.certificate && (
                      <div className="shrink-0 flex items-center justify-end">
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedCertificate(exp.certificate || null)
                          }
                          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-mono font-medium bg-[var(--bg-surface-elevated)] hover:bg-[var(--acc-muted)] text-[var(--text-primary)] hover:text-[var(--acc-text)] border border-[var(--border-subtle)] hover:border-[var(--acc)]/40 transition-colors cursor-pointer min-h-[40px] w-full sm:w-auto"
                          aria-label={`View ${exp.certificate.title} for ${exp.company}`}
                        >
                          <FileText
                            className="w-4 h-4 text-[var(--acc-text)]"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                          <span>View certificate</span>
                        </button>
                      </div>
                    )}
                  </div>
                </Card>
              </div>
            );
          })}
        </div>
      </Container>

      {/* Certificate Modal Dialog */}
      {selectedCertificate && (
        <CertificateModal
          isOpen={!!selectedCertificate}
          onClose={() => setSelectedCertificate(null)}
          title={selectedCertificate.title}
          subtitle={selectedCertificate.issuer}
          fileUrl={selectedCertificate.fileUrl}
          downloadName={selectedCertificate.downloadName}
        />
      )}
    </section>
  );
}
