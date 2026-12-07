import { Container } from "@/components/ui/Container";
import { ContactForm } from "./ContactForm";
import { CopyEmailButton } from "./CopyEmailButton";
import { SiteConfig } from "@/types/site";
import { ArrowUpRight, Mail } from "lucide-react";

interface ContactSectionProps {
  site: SiteConfig;
}

const COLLABORATION_AREAS = [
  "Software Engineering & Backend Roles",
  "REST APIs, Databases & System Design",
  "Full-Stack Next.js & NestJS Products",
];

export function ContactSection({ site }: ContactSectionProps) {
  const socialLinks = [
    {
      name: "GitHub",
      href: site.socials.github,
      external: true,
      icon: (
        <>
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </>
      ),
    },
    {
      name: "LinkedIn",
      href: site.socials.linkedin,
      external: true,
      icon: (
        <>
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </>
      ),
    },
    {
      name: "X",
      href: site.socials.x,
      external: true,
      icon: (
        <>
          <path d="M4 4l11.7 16H20L8.3 4z" />
          <path d="M4 20l6.8-6.8M13.2 10.8 20 4" />
        </>
      ),
    },
    {
      name: "Instagram",
      href:
        site.socials.instagram || "https://www.instagram.com/its.chiranjeev/",
      external: true,
      icon: (
        <>
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <path d="M16 11.4A4 4 0 1 1 12.6 8 4 4 0 0 1 16 11.4z" />
          <path d="M17.5 6.5h.01" />
        </>
      ),
    },
    {
      name: "LeetCode",
      href:
        site.socials.leetcode || "https://leetcode.com/u/its_chiranjeev11/",
      external: true,
      icon: <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />,
    },
    {
      name: "Email",
      href: site.socials.email || `mailto:${site.email}`,
      external: false,
      icon: (
        <>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-10 5L2 7" />
        </>
      ),
    },
  ];

  return (
    <section
      id="contact"
      className="py-[64px] min-[901px]:py-[92px] border-b border-[var(--line)] overflow-x-clip"
    >
      <Container size="reference">
        {/* Eyebrow, Heading & Lead */}
        <div data-reveal="" data-reveal-dir="left" className="mb-8 min-[901px]:mb-10">
          <span className="block font-medium text-[12px] tracking-[0.14em] uppercase text-[var(--acc)]">
            Contact
          </span>
          <h2 className="text-[clamp(30px,5vw,50px)] font-bold leading-[1.1] tracking-[-0.03em] mt-[10px] mb-[14px] text-[var(--text)]">
            Let&rsquo;s build{" "}
            <em className="not-italic text-gradient-accent">together.</em>
          </h2>
          <p className="text-[var(--sec)] max-w-[640px] m-0 leading-[1.6]">
            Have an engineering role, a technical consultation or a backend
            collaboration in mind? Reach out directly by email or use the form
            below. I usually respond within 1–2 business days.
          </p>
        </div>

        {/* 2-Column Editorial Split */}
        <div className="grid grid-cols-1 min-[901px]:grid-cols-[0.95fr_1.15fr] gap-5 sm:gap-6 items-stretch">
          {/* Left Card: Direct Email, Focus Areas & Socials */}
          <div
            data-reveal=""
            data-reveal-dir="left"
            style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
            className="relative rounded-[24px] bg-[var(--surf)] border border-[var(--line)] p-6 sm:p-7 flex flex-col justify-between overflow-hidden"
          >
            {/* Subtle Ambient Glow */}
            <div
              aria-hidden="true"
              style={{
                background:
                  "radial-gradient(480px circle at 0% 0%, rgba(var(--acc2-rgb),0.08), transparent 60%)",
              }}
              className="pointer-events-none absolute inset-0"
            />

            <div className="relative z-10">
              {/* Availability & Response Time Strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-5 border-b border-[var(--line)]/70">
                <span className="inline-flex items-center gap-2 text-xs text-[var(--text)]">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  <span>Open to work</span>
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[var(--surf-2)] border border-[var(--line)] text-[11px] text-[var(--sec)]">
                  Replies in 1–2 days
                </span>
              </div>

              {/* Direct Email Card */}
              <div className="rounded-[18px] bg-[var(--surf-2)]/70 border border-[var(--line)] p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.12em] uppercase text-[var(--sec)]">
                    <Mail className="w-3.5 h-3.5 text-[var(--text)]" strokeWidth={1.85} />
                    <span>Direct Email</span>
                  </span>
                  <CopyEmailButton email={site.email} />
                </div>

                <a
                  href={`mailto:${site.email}`}
                  className="group inline-flex items-center gap-2 text-[15px] sm:text-[18px] font-bold tracking-[-0.015em] text-[var(--text)] hover:text-[var(--acc)] transition-colors break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] rounded"
                >
                  <span>{site.email}</span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[var(--sec)] group-hover:text-[var(--acc)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                    strokeWidth={1.75}
                  />
                </a>
              </div>

              {/* Best Suited For */}
              <div className="mt-6">
                <span className="block text-[11px] tracking-[0.14em] uppercase text-[var(--sec)] mb-3">
                  Best suited for
                </span>
                <ul className="space-y-2.5 m-0 p-0 list-none">
                  {COLLABORATION_AREAS.map((area) => (
                    <li
                      key={area}
                      className="flex items-center gap-2.5 text-[13.5px] sm:text-[14px] text-[var(--sec)]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--acc2)] shrink-0" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Social Links Strip */}
            <div className="relative z-10 mt-7 pt-5 border-t border-[var(--line)]/70">
              <span className="block text-[11px] tracking-[0.14em] uppercase text-[var(--sec)] mb-3">
                Connect
              </span>
              <div className="flex flex-wrap gap-2.5">
                {socialLinks.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    aria-label={item.name}
                    title={item.name}
                    className="w-10 h-10 rounded-full border border-[var(--line)] bg-[var(--surf-2)]/80 text-[var(--text)] hover:-translate-y-0.5 hover:border-[var(--acc)] inline-flex items-center justify-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                  >
                    <svg
                      className="w-[17px] h-[17px] fill-none stroke-current stroke-[1.9]"
                      viewBox="0 0 24 24"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {item.icon}
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Card: Preserved Web3Forms ContactForm */}
          <div
            data-reveal=""
            data-reveal-dir="right"
            style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
            className="rounded-[24px] bg-[var(--surf)] border border-[var(--line)] p-6 sm:p-7"
          >
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
