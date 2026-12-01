"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { CertificateModal } from "@/components/ui/CertificateModal";
import { TechLogo } from "@/components/ui/TechLogo";
import { ExperienceCertificate, ExperienceItem } from "@/types/experience";
import { FileText } from "lucide-react";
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
          <p className="text-[var(--sec)] max-w-[640px] leading-[1.6]">
            Professional backend internship at Digixito Media Pvt. Ltd. alongside
            independent full-stack and API engineering.
          </p>
        </div>

        {/* Reference Vertical Timeline (.tl) */}
        <div className="relative pl-[30px] border-l-2 border-[var(--line)] ml-[6px]">
          {experiences.map((exp) => {
            const isInternship = exp.employmentType === "Internship";
            const metaLabel = isInternship
              ? `PROFESSIONAL INTERNSHIP · ${exp.period.toUpperCase()} · ${exp.location.toUpperCase()}`
              : `INDEPENDENT DEVELOPMENT · ${exp.period.toUpperCase()} · ${exp.location.toUpperCase()}`;

            return (
              <div
                key={exp.id}
                className="relative mb-[30px] last:mb-0 before:content-[''] before:absolute before:-left-[39px] before:top-2 before:w-4 before:h-4 before:rounded-full before:bg-[var(--bg)] before:border-[3px] before:border-[var(--acc)]"
              >
                <div className="rounded-[22px] bg-[var(--surf)] border border-[var(--line)] p-[26px]">
                  {/* Metadata Line */}
                  <div className="font-mono text-[12px] text-[var(--sec)] mb-2 leading-relaxed">
                    {metaLabel}
                  </div>

                  {/* Role & Company */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="text-[22px] sm:text-[24px] font-bold text-[var(--text)] m-0 tracking-[-0.02em]">
                        {exp.role}
                      </h3>
                      <div className="flex items-center gap-2 mt-1.5">
                        {exp.logo && (
                          <span className="w-5 h-5 rounded overflow-hidden bg-white dark:bg-black border border-[var(--line)] inline-flex items-center justify-center p-0.5 shrink-0">
                            <Image
                              src={exp.logo}
                              alt={`${exp.company} logo`}
                              width={20}
                              height={20}
                              className="object-contain"
                            />
                          </span>
                        )}
                        <p className="m-0 text-[var(--acc)] font-medium text-[15px]">
                          {exp.company}
                          {isInternship ? " · 6 months" : ""}
                        </p>
                      </div>
                    </div>

                    {exp.certificate && (
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedCertificate(exp.certificate || null)
                        }
                        className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full text-[13px] font-mono font-medium bg-[var(--surf-2)] hover:border-[var(--acc)] text-[var(--text)] border border-[var(--line)] transition-colors cursor-pointer shrink-0 self-start sm:self-center"
                        aria-label={`View ${exp.certificate.title} for ${exp.company}`}
                      >
                        <FileText
                          className="w-3.5 h-3.5 text-[var(--acc)]"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span>View certificate</span>
                      </button>
                    )}
                  </div>

                  {/* Verified Contributions List (ul.pts) */}
                  <ul className="list-disc pl-[18px] text-[var(--sec)] my-[14px] space-y-[7px] text-[15px] leading-[1.6]">
                    {exp.highlights.map((highlight, index) => (
                      <li key={index}>{highlight}</li>
                    ))}
                  </ul>

                  {/* Compact Technology Tags (.tags) */}
                  <div className="flex flex-wrap gap-[6px] pt-1">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1.5 font-mono text-[12px] px-[10px] py-[4px] rounded-[8px] bg-[var(--soft)] text-[var(--text)]"
                      >
                        <TechLogo name={tech} className="w-3.5 h-3.5 text-[var(--acc)] shrink-0" />
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>

      {/* Preserved Certificate Modal Dialog */}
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
