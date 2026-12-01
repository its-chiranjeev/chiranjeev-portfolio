import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "./ContactForm";
import { CopyEmailButton } from "./CopyEmailButton";
import {
  GithubIcon,
  LinkedinIcon,
  XIcon,
  LeetCodeIcon,
} from "@/components/ui/icons";
import { SiteConfig } from "@/types/site";
import { Mail, Phone, Send } from "lucide-react";

interface ContactSectionProps {
  site: SiteConfig;
}

export function ContactSection({ site }: ContactSectionProps) {
  const verifiedPhone = site.phone?.trim();
  const rawTel = verifiedPhone ? verifiedPhone.replace(/\s+/g, "") : "";

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
    >
      <Container size="wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start">
          {/* Left Column: Editorial Intro & Direct Channels */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <SectionHeading badge="Contact" title="" className="mb-0" />
              <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.06] text-[var(--text-primary)] mb-4">
                Let&apos;s build{" "}
                <em className="serif text-[var(--acc-text)] not-italic">
                  together.
                </em>
              </h2>

              <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed mb-8 max-w-[54ch]">
                Have an engineering role, technical consultation, or backend
                systems collaboration in mind? Reach out directly via email,
                phone, or the form.
              </p>

              {/* Direct Contact Cards */}
              <div className="space-y-4 mb-6">
                {/* Email Card */}
                <div className="group p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--acc)]/40 transition-colors flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-[var(--acc-muted)] border border-[var(--acc)]/20 flex items-center justify-center shrink-0 text-[var(--acc-text)]">
                      <Mail
                        className="w-4 h-4"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="block font-mono text-xs text-[var(--text-tertiary)] mb-0.5">
                        Email
                      </span>
                      <a
                        href={`mailto:${site.email}`}
                        className="font-mono text-sm font-medium text-[var(--text-primary)] hover:text-[var(--acc-text)] transition-colors truncate block"
                      >
                        {site.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={`mailto:${site.email}`}
                      aria-label={`Send email to ${site.email}`}
                      title={`Send email to ${site.email}`}
                      className="relative w-9 h-9 sm:w-8 sm:h-8 rounded-lg border border-[var(--border-subtle)] hover:border-[var(--border-strong)] bg-[var(--bg-surface-elevated)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] after:absolute after:-inset-1.5 sm:after:hidden after:content-['']"
                    >
                      <Send
                        className="w-4 h-4"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </a>
                    <CopyEmailButton email={site.email} />
                  </div>
                </div>

                {/* Phone Card (displayed only if verified phone number exists) */}
                {verifiedPhone && (
                  <div className="group p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--acc)]/40 transition-colors flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-[var(--acc-muted)] border border-[var(--acc)]/20 flex items-center justify-center shrink-0 text-[var(--acc-text)]">
                        <Phone
                          className="w-4 h-4"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </div>
                      <div className="min-w-0">
                        <span className="block font-mono text-xs text-[var(--text-tertiary)] mb-0.5">
                          Phone
                        </span>
                        <a
                          href={`tel:${rawTel}`}
                          className="font-mono text-sm font-medium text-[var(--text-primary)] hover:text-[var(--acc-text)] transition-colors truncate block"
                        >
                          {verifiedPhone}
                        </a>
                      </div>
                    </div>
                    <a
                      href={`tel:${rawTel}`}
                      aria-label={`Call ${verifiedPhone}`}
                      title={`Call ${verifiedPhone}`}
                      className="relative w-9 h-9 sm:w-8 sm:h-8 rounded-lg border border-[var(--border-subtle)] hover:border-[var(--border-strong)] bg-[var(--bg-surface-elevated)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] shrink-0 after:absolute after:-inset-1.5 sm:after:hidden after:content-['']"
                    >
                      <Phone
                        className="w-4 h-4"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                )}
              </div>

              {/* Response Availability */}
              <p className="text-xs font-mono text-[var(--text-tertiary)] mb-8">
                Usually responds within 1–2 business days.
              </p>
            </div>

            {/* Social Connection Row */}
            <div className="pt-5 border-t border-[var(--border-subtle)]">
              <span className="block font-mono text-xs text-[var(--text-tertiary)] mb-3">
                Profiles
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={site.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="relative inline-flex items-center gap-2 px-3 py-1.5 min-h-[36px] rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--acc)]/40 hover:bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-xs font-mono transition-colors after:absolute after:-inset-1 sm:after:hidden after:content-['']"
                >
                  <GithubIcon className="w-4 h-4 text-[var(--mute)]" />
                  <span>GitHub</span>
                </a>
                <a
                  href={site.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="relative inline-flex items-center gap-2 px-3 py-1.5 min-h-[36px] rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--acc)]/40 hover:bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-xs font-mono transition-colors after:absolute after:-inset-1 sm:after:hidden after:content-['']"
                >
                  <LinkedinIcon className="w-4 h-4 text-[var(--mute)]" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={site.socials.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X Profile"
                  className="relative inline-flex items-center gap-2 px-3 py-1.5 min-h-[36px] rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--acc)]/40 hover:bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-xs font-mono transition-colors after:absolute after:-inset-1 sm:after:hidden after:content-['']"
                >
                  <XIcon className="w-4 h-4 text-[var(--mute)]" />
                  <span>X</span>
                </a>
                <a
                  href={site.socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode Profile"
                  className="relative inline-flex items-center gap-2 px-3 py-1.5 min-h-[36px] rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--acc)]/40 hover:bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-xs font-mono transition-colors after:absolute after:-inset-1 sm:after:hidden after:content-['']"
                >
                  <LeetCodeIcon className="w-4 h-4 text-[var(--mute)]" />
                  <span>LeetCode</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form Panel */}
          <div className="lg:col-span-7">
            <Card className="p-6 sm:p-8 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl relative">
              <div className="flex items-center justify-between gap-3 mb-6 pb-4 border-b border-[var(--border-subtle)]">
                <h3 className="font-mono text-sm font-medium text-[var(--text-primary)]">
                  Send a direct message
                </h3>
                <span className="text-xs font-mono text-[var(--mute)] shrink-0">
                  Web3Forms
                </span>
              </div>

              <ContactForm />
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}
