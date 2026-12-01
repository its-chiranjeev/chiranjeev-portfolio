import { Container } from "@/components/ui/Container";
import { ContactForm } from "./ContactForm";
import { CopyEmailButton } from "./CopyEmailButton";
import { GithubIcon, LinkedinIcon, XIcon } from "@/components/ui/icons";
import { SiteConfig } from "@/types/site";
import { Mail } from "lucide-react";

interface ContactSectionProps {
  site: SiteConfig;
}

export function ContactSection({ site }: ContactSectionProps) {
  const verifiedPhone = site.phone?.trim();
  const rawTel = verifiedPhone ? verifiedPhone.replace(/\s+/g, "") : "";

  return (
    <section
      id="contact"
      className="py-[64px] min-[901px]:py-[92px] border-b border-[var(--line)] bg-[var(--bg)]"
    >
      <Container size="reference">
        {/* Reference Eyebrow, Heading & Lead */}
        <div className="mb-8 min-[901px]:mb-10">
          <span className="block font-mono font-medium text-[12px] tracking-[0.14em] uppercase text-[var(--acc)]">
            Contact
          </span>
          <h2 className="text-[clamp(30px,5vw,50px)] font-bold leading-[1.1] tracking-[-0.03em] mt-[10px] mb-[14px] text-[var(--text)]">
            Let&rsquo;s build{" "}
            <em className="not-italic text-[var(--acc)]">together.</em>
          </h2>
          <p className="text-[var(--sec)] max-w-[640px] leading-[1.6]">
            Have an engineering role, a technical consultation, or a backend
            collaboration in mind? Reach out by email, phone, or the form. I
            usually respond within 1–2 business days.
          </p>
        </div>

        {/* Reference 2-Column .contact Split */}
        <div className="grid grid-cols-1 min-[901px]:grid-cols-[1fr_1.1fr] gap-5 items-start">
          {/* Left Card: Direct Contact & Verified Profiles (GitHub, LinkedIn, X) */}
          <div className="rounded-[22px] bg-[var(--surf)] border border-[var(--line)] p-[26px]">
            <small className="block font-mono font-medium text-[12px] tracking-[0.14em] uppercase text-[var(--acc)]">
              Email
            </small>
            <div className="flex items-center justify-between gap-2 mt-1.5 mb-0.5">
              <a
                href={`mailto:${site.email}`}
                className="text-[clamp(19px,2.8vw,24px)] font-bold tracking-[-0.02em] text-[var(--text)] hover:text-[var(--acc)] transition-colors break-all"
              >
                {site.email}
              </a>
              <CopyEmailButton email={site.email} />
            </div>

            {verifiedPhone && (
              <>
                <small className="block font-mono font-medium text-[12px] tracking-[0.14em] uppercase text-[var(--acc)] mt-[22px]">
                  Phone
                </small>
                <a
                  href={`tel:${rawTel}`}
                  className="block text-[clamp(19px,2.8vw,24px)] font-bold tracking-[-0.02em] text-[var(--text)] hover:text-[var(--acc)] transition-colors mt-1.5"
                >
                  {verifiedPhone}
                </a>
              </>
            )}

            {/* Verified Social Links (GitHub, LinkedIn, X, Email — no Instagram/Facebook) */}
            <div className="flex flex-wrap gap-2.5 mt-[22px]">
              <a
                href={site.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="w-10 h-10 rounded-full border border-[var(--line)] bg-[var(--bg)] text-[var(--text)] hover:border-[var(--acc)] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                <GithubIcon className="w-[18px] h-[18px]" />
              </a>
              <a
                href={site.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className="w-10 h-10 rounded-full border border-[var(--line)] bg-[var(--bg)] text-[var(--text)] hover:border-[var(--acc)] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                <LinkedinIcon className="w-[18px] h-[18px]" />
              </a>
              <a
                href={site.socials.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                title="X"
                className="w-10 h-10 rounded-full border border-[var(--line)] bg-[var(--bg)] text-[var(--text)] hover:border-[var(--acc)] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                <XIcon className="w-[18px] h-[18px]" />
              </a>
              <a
                href={`mailto:${site.email}`}
                aria-label="Email"
                title="Email"
                className="w-10 h-10 rounded-full border border-[var(--line)] bg-[var(--bg)] text-[var(--text)] hover:border-[var(--acc)] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                <Mail className="w-[18px] h-[18px]" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Card: Preserved Web3Forms ContactForm */}
          <div className="rounded-[22px] bg-[var(--surf)] border border-[var(--line)] p-[26px]">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
